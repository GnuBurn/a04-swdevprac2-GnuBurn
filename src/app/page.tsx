import Image from "next/image";
import styles from "./page.module.css";
import Banner from '@/components/Banner';
import Card from '@/components/Card';

export default function Home() {
  return (
    <div className={styles.page}>
      <main>
        <Banner />
        <div style={{margin: "20px", display: "flex", flexDirection:"row", flexWrap: "wrap", justifyContent:"space-between", alignContent:"flex-start"}}>
          <Card imgSrc='/img/bloom.jpg' venueName="The Bloom Pavilion"/>
          <Card imgSrc='/img/sparkspace.jpg' venueName="Spark Space"/>
          <Card imgSrc='/img/grandtable.jpg' venueName="The Grand Table"/>
        </div>
      </main>
    </div>
  );
}
