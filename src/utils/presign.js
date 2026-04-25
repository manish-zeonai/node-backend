#!/usr/bin/env node
require("dotenv").config();

const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const { defaultProvider } = require("@aws-sdk/credential-provider-node");

const s3 = new S3Client({
	region: process.env.AWS_REGION,
	credentials: defaultProvider(),
});

const key = "Arcade/org/Administration/MANUS HEALTH SERVICE DATA 2025 (1).xlsx";

(async () => {
	const url = await getSignedUrl(
		s3,
		new GetObjectCommand({
			Bucket: process.env.BUCKET_NAME,
			Key: key,
		}),
		{ expiresIn: 604800 }
	);
	console.log(url);
})();
