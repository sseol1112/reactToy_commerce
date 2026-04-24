
import { useState } from 'react';
import styles from './ProductListPage.module.scss';

export default function PLP() {
    const [viewCount, setViewCount] = useState(2);
    var brandName = "Homly";
    let prdInfo = [
        {
            id: 1,
            name : "상품 1",
            img : "",
            desc : "상품 1 입니다"
        },   
        {
            id: 2,
            name : "상품 2",
            img : "",
            desc : "상품 2 입니다"
        },   
        {
            id: 3,
            name : "상품 3",
            img : "",
            desc : "상품 3 입니다"
        },   
        {
            id: 4,
            name : "상품 4",
            img : "",
            desc : "상품 4 입니다"
        },   
        {
            id: 5,
            name : "상품 5",
            img : "",
            desc : "상품 5 입니다"
        },   
        {
            id: 6,
            name : "상품 6",
            img : "",
            desc : "상품 6 입니다"
        },   
    ]

    return (
        <div className={styles.plpWrap}>

            <div className={styles.prdHead}>
                <p><span>{brandName}</span> 의 상품 페이지 입니다.</p>

                <div className={styles.filterGrp}>
                    <button type="button" onClick={() => setViewCount(2)}>x2</button>
                    <button type="button" onClick={() => setViewCount(3)}>x3</button>
                </div>
            </div>
            
            <ul className={styles.prdList}
                style={{ gridTemplateColumns: `repeat(${viewCount}, minmax(0, 1fr))` }}>
                {prdInfo.map((prd) => (
                <li key={prd.id}>
                    <a href="#">
                    <div className={styles.prdInfo}>
                        <div className={styles.prdImg}>
                        <img
                            src={prd.img || 'https://via.placeholder.com/150'}
                            alt={`${prd.name} 이미지`}
                        />
                        </div>
                        <div className={styles.prdName}>{prd.name}</div>
                        <div className={styles.prdDesc}>{prd.desc}</div>
                    </div>
                    </a>
                </li>
                ))}
            </ul>
        </div>
    );
}
