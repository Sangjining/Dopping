import React from 'react';
import useInquiryStore from '../../../../store/inquiryStore';
import { INQUIRY_STATUS } from '../../../../constants/inquiryStatus';
import styles from './InquiryTable.module.css';

const InquiryRow = ({ inquiry, onShowDetail }) => {
  const { deleteInquiry } = useInquiryStore();

  return (
    <tr className={styles.row}>
      <td
        onClick={() => onShowDetail(inquiry)}
        style={{ cursor: 'pointer', textDecoration: 'underline' }}
      >
        {inquiry.userNickname}
      </td>
      <td>{inquiry.email}</td>
      <td>{inquiry.title}</td>
      <td>{INQUIRY_STATUS[inquiry.status.toUpperCase()]?.label}</td>
      <td>{inquiry.createdAt}</td>
      <td>
        <button
          onClick={() => deleteInquiry(inquiry.id)}
          style={{ color: 'red' }}
        >
          삭제
        </button>
      </td>
    </tr>
  );
};

export default InquiryRow;
