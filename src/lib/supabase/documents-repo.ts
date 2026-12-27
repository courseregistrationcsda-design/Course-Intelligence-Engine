import type { CourseDocumentRecord } from "@/lib/domain/documents";

const globalForDocs = globalThis as unknown as {
  __csdaCourseDocuments?: CourseDocumentRecord[];
};

export function getCourseDocuments(campaignId?: string): CourseDocumentRecord[] {
  if (!globalForDocs.__csdaCourseDocuments) {
    globalForDocs.__csdaCourseDocuments = [];
  }
  if (!campaignId) return globalForDocs.__csdaCourseDocuments;
  return globalForDocs.__csdaCourseDocuments.filter(
    (d) => d.campaignId === campaignId
  );
}

export function addCourseDocument(
  record: CourseDocumentRecord
): CourseDocumentRecord {
  const list = getCourseDocuments();
  list.unshift(record);
  return record;
}
