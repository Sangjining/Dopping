import React, { useEffect, useState } from 'react';
import Header from '../../container/header/Header';
import Footer from '../../container/footer/Footer';
import DoppingLogo from '../../assets/Dopping.svg';
import useUserStore from '../../store/userStore';

const MyPage = () => {
  const {
    currentUser,
    users,
    payments,
    inquiries,
    fetchUsers,
    fetchPayments,
    fetchInquiries,
    updateUserInfo,
  } = useUserStore();

  const [editMode, setEditMode] = useState(false);
  const [fundings, setFundings] = useState([]); // ✅ 추가된 펀딩 상태

  useEffect(() => {
    fetch('/data/fundingData.json') // ✅ 펀딩 데이터 불러오기
      .then(res => res.json())
      .then(data => setFundings(data))
      .catch(err => console.error('펀딩 데이터 로드 실패:', err));
  }, []);

  const [form, setForm] = useState({ nickname: '', email: '', phone: '' });

  useEffect(() => {
    fetchUsers();
    fetchPayments();
    fetchInquiries();
  }, []);

  const user = users.find((u) => u.userId === currentUser?.userId);
  const myPayments = payments.filter((p) => p.userId === currentUser?.userId);
  const myInquiries = inquiries.filter((q) => q.email === user?.email);

  useEffect(() => {
    if (user) {
      setForm({ nickname: user.nickname, email: user.email, phone: user.phone });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSave = () => {
    updateUserInfo(currentUser.userId, form);
    setEditMode(false);
  };

  return (
    <div style={styles.container}>
      <Header />

      <div style={styles.card}>
        <div style={styles.titleRow}>
          <img src={DoppingLogo} alt="로고" style={styles.logo} />
          <h2 style={styles.title}>마이페이지</h2>
        </div>

        {user ? (
          <div style={styles.infoBox}>
            {editMode ? (
              <>
                <input name="nickname" value={form.nickname} onChange={handleChange} style={styles.input} />
                <input name="email" value={form.email} onChange={handleChange} style={styles.input} />
                <input name="phone" value={form.phone} onChange={handleChange} style={styles.input} />
                <button style={styles.button} onClick={handleSave}>저장</button>
              </>
            ) : (
              <>
                <div style={styles.infoItem}><span style={styles.label}>이름</span><span style={styles.value}>{user.nickname}</span></div>
                <div style={styles.infoItem}><span style={styles.label}>이메일</span><span style={styles.value}>{user.email}</span></div>
                <div style={styles.infoItem}><span style={styles.label}>전화번호</span><span style={styles.value}>{user.phone}</span></div>
                <div style={styles.infoItem}><span style={styles.label}>가입일</span><span style={styles.value}>{user.joinedAt}</span></div>
                <button style={styles.button} onClick={() => setEditMode(true)}>회원정보 수정</button>
              </>
            )}
          </div>
        ) : (
          <p>로그인된 사용자 정보가 없습니다.</p>
        )}

        <h3 style={styles.subTitle}>💳 결제 내역</h3>
        {myPayments.length === 0 ? (
          <p style={styles.empty}>결제 내역이 없습니다.</p>
        ) : (
          <ul style={styles.list}>
            {myPayments.map((p) => (
              <li key={p.paymentId} style={styles.listItem}>
                [{p.createdAt}] {p.amount.toLocaleString()}원 ({p.method}) - {p.status}
              </li>
            ))}
          </ul>
        )}

        <h3 style={styles.subTitle}>❓ 문의 내역</h3>
        {myInquiries.length === 0 ? (
          <p style={styles.empty}>문의 내역이 없습니다.</p>
        ) : (
          <ul style={styles.list}>
            {myInquiries.map((q) => (
              <li key={q.id} style={styles.listItem}>
                [{q.createdAt}] {q.title} - {q.status}
              </li>
            ))}
          </ul>
        )}

        {/* ✅ 참여한 펀딩 내역 */}
        <h3 style={styles.subTitle}>🎁 참여한 펀딩 내역</h3>
        {fundings
          .filter(f => f.participants.some(p => p.userId === currentUser.userId))
          .map(f => {
            const myParticipation = f.participants.find(p => p.userId === currentUser.userId);
            return (
              <div key={f.fundingId} style={{ marginBottom: '10px' }}>
                <strong>{f.title}</strong> - {myParticipation.amount.toLocaleString()}원 참여
              </div>
            );
          })}
      </div>

      <Footer />
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
    paddingBottom: '50px',
  },
  card: {
    maxWidth: '700px',
    margin: '50px auto',
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '30px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
  },
  logo: {
    width: '40px',
    marginRight: '10px',
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
  },
  subTitle: {
    marginTop: '40px',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  infoBox: {
    marginBottom: '20px',
  },
  infoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #eee',
  },
  label: {
    fontWeight: 'bold',
  },
  value: {
    color: '#555',
  },
  input: {
    width: '100%',
    padding: '8px',
    marginBottom: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  button: {
    padding: '10px',
    marginTop: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  listItem: {
    padding: '10px',
    borderBottom: '1px solid #eee',
  },
  empty: {
    color: '#888',
    fontStyle: 'italic',
  },
};

export default MyPage;

