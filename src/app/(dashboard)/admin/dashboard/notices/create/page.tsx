import { AdminRecordForm } from "@/components/features/admin/AdminRecordForm";
import { NOTICE_AUDIENCES, NOTICE_STATUSES } from "@/lib/notice-record";

export default function CreateNoticePage() {
  return (
    <AdminRecordForm
      title="Create Notice"
      description="Write an announcement for your school community."
      cancelHref="/admin/dashboard/notices"
      submitEndpoint="/api/admin/notices"
      sectionLabel="Communication"
      detailsTitle="Notice details"
      detailsDescription="Set the notice date and audience, then publish it or save it as a draft."
      saveLabel="Save notice"
      successMessage="Notice saved successfully"
      errorMessage="Unable to save notice"
      clearOnSuccess
      fields={[
        { name: "title", label: "Title", placeholder: "e.g. Mid-Term examination schedule" },
        { name: "date", label: "Notice date", type: "date" },
        { name: "audience", label: "Audience", options: [...NOTICE_AUDIENCES] },
        { name: "status", label: "Status", options: [...NOTICE_STATUSES] },
        { name: "content", label: "Message", multiline: true },
      ]}
    />
  );
}
