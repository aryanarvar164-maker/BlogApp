import conf from '../conf/conf.js';

export function getFilePreviewUrl(fileId) {
    if (!fileId) return null;
    return `${conf.appwriteUrl.replace(/\/$/,"")}/storage/buckets/${conf.appwriteBucketId}/files/${fileId}/preview?project=${conf.appwriteProjectId}`;
}
