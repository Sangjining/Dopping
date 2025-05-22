import React, { useEffect, useState } from 'react';
import useFundingStore from '../../../store/fundingStore';
import FundingTable from '../components/Funding/FundingTable';
// import FundingDetailModal from '../components/Funding/FundingDetailModal'; // 필요시

const AdminProjectPage = () => {
  const { fundings, fetchFundings } = useFundingStore();
  const [selectedFunding, setSelectedFunding] = useState(null);

  useEffect(() => {
    fetchFundings();
  }, []);

  const handleCloseModal = () => {
    setSelectedFunding(null);
  };

  return (
    <>
      <h2>펀딩 관리</h2>
      <FundingTable fundings={fundings} onShowDetail={setSelectedFunding} />
      {/* <FundingDetailModal funding={selectedFunding} onClose={handleCloseModal} /> */}
    </>
  );
};

export default AdminProjectPage;
