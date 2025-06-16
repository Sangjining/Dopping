import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useProductStore } from '../../store/productStore';
import ProductDetailSlider from './ProductDetailSlider';
import styles from './ProductDetailPage.module.css';
import PayButton from '../../Component/PayButton'

function ProductDetailPage() {
  const { id } = useParams();
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const products = useProductStore((state) => state.products);
  const product = useProductStore((state) => state.getProductById(parseInt(id)));


  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  // 👉 아직 로딩 중이거나 product를 못 찾은 경우
  if (!product) {
    return <div className="productDetailContainer">상품 정보를 불러오는 중입니다...</div>;
  }

  return (
    <div className={styles.productDetailContainer}>
  <div className={styles.productMainInfo}>
    <div className={styles.productImageCarousel}>
      <ProductDetailSlider images={Array.isArray(product.image) ? product.image : [product.image]} />
    </div>
    
    <div className={styles.productInfoText}>
      <h2>{product.name}</h2>
      <p className={styles.price}>{product.price.toLocaleString()}원</p>
      <p className={styles.reviews}>리뷰 00개</p>
      <div className={styles.actions}>
        <button className={styles.like}>🤍 좋아요</button>
        <button className={styles.cart}>장바구니</button>
        <PayButton></PayButton>
      </div>
    </div>
  </div>

      {/* <div
        className={styles.productdetaildescription}
        style={{
          marginTop: '2rem',
          padding: '2rem',
          borderTop: '1px solid #ccc',
          textAlign: 'center',
          whiteSpace: 'normal',
          wordBreak: 'break-word',
          height: 'auto',
          overflow: 'visible',
        }}
        ></div> */}

        <div className={styles.productdetaildescription}>
      <h3>제품 상세페이지</h3>
      <p>{product.description ? product.description : '❌ 설명 없음 (데이터 없음)'}</p>

    </div>
  </div>
  );
}


export default ProductDetailPage;
