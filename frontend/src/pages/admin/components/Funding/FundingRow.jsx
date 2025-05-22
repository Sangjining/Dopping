import React from 'react';
import useFundingStore from '../../../../store/fundingStore';

const FundingRow = ({ funding, onShowDetail }) => {
  const updateFundingStatus = useFundingStore((state) => state.updateFundingStatus);

  return (
    <tr>
      <td onClick={() => onShowDetail(funding)} style={{ cursor: 'pointer', textDecoration: 'underline' }}>
        {funding.title}
      </td>
      <td>{funding.creator}</td>
      <td>{funding.goalAmount.toLocaleString()}원</td>
      <td>{funding.currentAmount.toLocaleString()}원</td>
      <td>{funding.status}</td>
      <td>
        {funding.status === '대기중' && (
          <>
            <button onClick={() => updateFundingStatus(funding.fundingId, '승인됨')}>승인</button>
            <button style={{ marginLeft: '8px', color: 'red' }} onClick={() => updateFundingStatus(funding.fundingId, '거절됨')}>거절</button>
          </>
        )}
        {funding.status === '승인됨' && (
          <button onClick={() => updateFundingStatus(funding.fundingId, '마감됨')}>마감</button>
        )}
      </td>
    </tr>
  );
};

export default FundingRow;
