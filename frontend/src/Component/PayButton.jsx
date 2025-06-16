import { useEffect } from 'react';

const PayButton = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.iamport.kr/js/iamport.payment-1.2.0.js';
    script.async = true;
    script.onload = () => {
      if (window.IMP) {
        console.log('✅ IMP 로딩 및 초기화 완료');
        window.IMP.init('imp82420487');  // 본인 가맹점 코드
      }
    };
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  const onClickPayment = () => {
    const { IMP } = window;
    if (!IMP) return alert('IMP 객체를 찾을 수 없습니다.');

    IMP.request_pay(
      {
        pg: 'nice',  // 최신 방식
        pay_method: 'card',
        merchant_uid: 'test_' + new Date().getTime(),
        name: '도핑 테스트 상품',
        amount: 1000,
        buyer_email: 'test@test.com',
        buyer_name: '홍길동',
        buyer_tel: '01012345678',
        buyer_addr: '서울 강남구',
        buyer_postcode: '123-456',
      },
      (rsp) => {
        if (rsp.success) {
          alert(`✅ 결제 성공: imp_uid=${rsp.imp_uid}`);
        } else {
          alert(`❌ 결제 실패: ${rsp.error_msg}`);
        }
      }
    );
  };

  return <button onClick={onClickPayment}>💳 결제하기 </button>
};

export default PayButton;
