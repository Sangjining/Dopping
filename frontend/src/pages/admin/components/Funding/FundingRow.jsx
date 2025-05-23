import React from 'react';
import useFundingStore from '../../../../store/fundingStore';
import { FUNDING_STATUS } from '../../../../constants/fundingStatus';
import styles from './FundingTable.module.css';

const FundingRow = ({ funding, onShowDetail }) => {
  const { approveFunding, rejectFunding, closeFunding } = useFundingStore();

  return (
    <tr className={styles.fundingRow}>
      <td
        onClick={() => onShowDetail(funding)}
        style={{ cursor: 'pointer', textDecoration: 'underline' }}
      >
        {funding.title}
      </td>
      <td>{funding.creator}</td>
      <td>{funding.goalAmount.toLocaleString()}원</td>
      <td>{funding.currentAmount.toLocaleString()}원</td>
      <td>{FUNDING_STATUS[funding.status.toUpperCase()]?.label || funding.status}</td>
      <td>
        {funding.status === FUNDING_STATUS.PENDING.code && (
          <>
            <button
              className={`${styles.status}`}
              onClick={() => approveFunding(funding.fundingId)}
            >
              승인
            </button>
            <button
              className={`${styles.danger}`}
              onClick={() => rejectFunding(funding.fundingId)}
            >
              거절
            </button>
          </>
        )}

        {funding.status === FUNDING_STATUS.APPROVED.code && (
          <button
            className={`${styles.danger}`}
            onClick={() => closeFunding(funding.fundingId)}
          >
            마감
          </button>
        )}
      </td>
    </tr>
  );
};

export default FundingRow;
