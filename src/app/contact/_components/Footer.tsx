import { ArrowRight } from "@/components/icons/arrow-right";
import Button from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-layer-03">
      <div className="bg-[url(/footer-background.png)] bg-center">
        <div className="flex gap-24 max-w-[1544px] mx-auto pt-12 pb-6">
          <h2 className="text-[58px] font-light text-link-primary">
            Try <span className="font-bold">OSIGN®</span> free and without
            obligation  – for 60 days
          </h2>
          <div className="flex flex-col gap-4 max-w-[384px]">
            <p>
              You can test the <b>full range of OSIGN®</b> features free of
              charge and without obligation <b>for 60 days.</b> During this
              time, you will already benefit from{" "}
              <b>all advantages of OSIGN®.</b>
              <br />
              <br />
            </p>
            <Button className="bg-black! ms-0! me-auto cursor-pointer">
              Start your 60-day trial now
            </Button>
          </div>
        </div>
      </div>
      <div className="border-t py-6">
        <div className="max-w-[1544px] mx-auto flex items-center gap-6">
          <p>
            <b>And after that? Only €20 net per month,</b> per user for
            non-profits, NGOs and SMEs ({"<"} 3 years)
          </p>
          <button className="bg-button-primary/8 text-link-primary font-bold text-[16px] py-2 px-4 flex items-center border border-subtle-01! cursor-pointer">
            Start your 60-day trial now
            <ArrowRight className="ms-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
