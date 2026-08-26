import Banner from '@/components/Banner';
import Card from '@/components/Card';

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-100">
      <main>
        <Banner />
        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-wrap gap-6">
            <Card imgSrc='/img/bloom.jpg' venueName="The Bloom Pavilion"/>
            <Card imgSrc='/img/sparkspace.jpg' venueName="Spark Space"/>
            <Card imgSrc='/img/grandtable.jpg' venueName="The Grand Table"/>
          </div>
        </section>
      </main>
    </div>
  );
}
