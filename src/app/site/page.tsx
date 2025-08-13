import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { pricingCards } from "@/lib/constants";
import clsx from "clsx";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { features } from "process";

export default function Home() {
  return (
    <main>
      <section className="min-h-screen w-full pt-36 relative flex items-center justify-center flex-col bg-dark">
        {/* ✅ Grid background layer */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] z-0" />

        {/* ✅ Foreground content */}
        <p className="text-center z-10 relative">
          Run Your Agency, in one place
        </p>
        <div className="bg-gradient-to-r from-primary to-[#100529] dark:to-[#f0f0f0] text-transparent bg-clip-text relative">
          <h1 className="text-6xl font-bold text-center md:text-[200px]">
            {" "}
            Plura
          </h1>
        </div>
        <div className="flex justify-center items-center relative md:mt[-70px]">
          <Image
            src="/assets/preview.png"
            alt="Banner Image"
            width={1200}
            height={1200}
            className=" rounded-tl-2xl rounded-tr-2xl border-2 border-muted  "
          />
          <div className="bottom-0 top-[50%] bg-gradient-to-t dark:from-background left-0 right-0 absolute z-10 "></div>
        </div>
      </section>
      <section className="flex justify-center items-center flex-col gap-4 md:!mt-20 mt-[-40px] mb-20">
        <h2 className="text-4xl text-center">Choose what you need </h2>
        <p className="text-muted-foreground text-center">
          Our straightforward pricing model is designed to be simple and
          transparent, so
          {" you can"} focus <br />
          on what matters most - growing your business for free.
        </p>
        <div className="flex   justify-center gap-4 flex-wrap">
          {pricingCards.map((card) => {
            // WIP: Wire up free product from stripe 
            return (
              <Card
                key={card.title}
                className={clsx("w-[300px] flex flex-col justify-between", {
                  "border-2 border-primary": card.title === "Unlimited Saas",
                })}
              >
                <CardHeader>
                  <CardTitle
                    className={clsx("", {
                      "text-muted-foreground": card.title !== "Unlimited Saas",
                    })}
                  >
                    {card.title}
                  </CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-4xl font-bold">{card.price}</span>
                  <span className="text-muted-foreground">/m</span>
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-4">
                  <div>
                    {card.features.map((feature) => (
                      <div key={feature} className="flex gap-2 items-center">
                        <Check className=" text-muted-foreground" />
                        <p>{feature}</p>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/agency?plan=${card.priceId}`}
                    className={clsx(
                      "w-full text-center bg-primary p-2 rounded-md",
                      {
                        "!bg-muted-foreground": card.title !== "Unlimited Saas",
                      }
                    )}
                  >
                    Get Started
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}
