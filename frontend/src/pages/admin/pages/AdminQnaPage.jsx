import React, { useEffect, useState } from 'react';
import useInquiryStore from '../../../store/inquiryStore';
import InquiryTable from '../components/Inquiry/InquiryTable';
import InquiryDetailModal from '../components/Inquiry/InquiryDetailModal';

const AdminQnaPage = () => {
  const { inquiries, fetchInquiries } = useInquiryStore();
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  return (
    <>
      <h2>문의 관리</h2>
      <InquiryTable inquiries={inquiries} onShowDetail={setSelectedInquiry} />
      {selectedInquiry && (
        <InquiryDetailModal
          inquiry={selectedInquiry}
          onClose={() => setSelectedInquiry(null)}
        />
      )}
    </>
  );
};

export default AdminQnaPage;
