import styles from './BrandAboutPage.module.scss';

export default function BrandInfo() {
    return (
        <div className={styles.brandInfoWrap}>
            <h5>Homly</h5>
            <div className={styles.brandInfo}>                                                  
                <p>
                    홈리는 일상 안에서 편안하게 입을 수 있는 옷을 디자인, 제작하고 있습니다. 
                    좋은 재료를 리서치하고 솜씨있는 작업자들과 함께 옷을 만들고 있습니다.
                    기본적인 범주의 옷들을 편안하고 아름다운 실루엣으로 디자인합니다.
                </p>
                <p className={styles.sub}>
                    Homly designs and produces comfortable clothes that can be worn in everday life.
                    We're eager to research good materials and make clothes with the skilled workers. 
                    We are designing basic categories of clothes with comfortable and beautiful silhouettes.
                </p>
            </div>
        </div>
    );
}