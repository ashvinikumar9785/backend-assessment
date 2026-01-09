const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const config = require('../config/env');
const logger = require('../config/logger');

const s3 = new S3Client({
    region: config.aws.region,
    credentials: {
        accessKeyId: config.aws.accessKeyId,
        secretAccessKey: config.aws.secretAccessKey,
    },
});

const uploadDatatoS3 = async (file) => {
    // mock upload if using dummy credentials
    if (config.aws.accessKeyId.startsWith('your_')) {
        logger.warn('Using mock S3 upload (dummy credentials detected)');
        return `https://mock-s3-bucket.com/${Date.now()}_${file.originalname}`;
    }

    const timestamp = Date.now();
    const key = `${timestamp}_${file.originalname}`;

    const uploadCommand = new PutObjectCommand({
        Bucket: config.aws.bucketName,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
    });

    try {
        await s3.send(uploadCommand);
        const fileUrl = `https://${config.aws.bucketName}.s3.${config.aws.region}.amazonaws.com/${key}`;
        return fileUrl;
    } catch (err) {
        logger.error('S3 upload failed:', err);
        throw new Error('File upload failed');
    }
};

module.exports = {
    uploadDatatoS3,
};
