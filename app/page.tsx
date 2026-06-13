import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Purpose from "@/components/Purpose";
import Notice from "@/components/Notice";
import News from "@/components/News";
import VideoBlock from "@/components/VideoBlock";
import Products from "@/components/Products";
import InstagramFeed from "@/components/Instagram";
import Distributor from "@/components/Distributor";
import Footer from "@/components/Footer";
import ScrollFx from "@/components/ScrollFx";

export default function Home() {
  return (
    <>
      <ScrollFx />
      <Header />
      <main>
        <Hero />
        <Statement />
        <Purpose />
        <Notice />
        <News />
        <VideoBlock />
        <Products />
        <InstagramFeed />
        <Distributor />
      </main>
      <Footer />
    </>
  );
}
