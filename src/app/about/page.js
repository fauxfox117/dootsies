import Image from "next/image";

import Marquee from "@/components/Marquee/Marquee";
import CTA from "@/components/CTA/CTA";
import { pageMetadata } from "@/lib/site";

import "./about.css";

export const metadata = pageMetadata({
  title: "Our Team | Dootsie's Greenville",
  description: "Meet the chefs and team behind Dootsie's in West Greenville, SC.",
  path: "/about",
  image: "/about/about-3.jpg",
});

const TEAM = {
  joe: {
    name: "Joe Cash",
    // bio: "Chef Joe Cash trained in elite kitchens, including Per Se, Noma, and Major Food Group's Torrisi and The Pool. In 2021 he returned to Greenville and opened Scoundrel, which earned Esquire and James Beard recognition, plus a MICHELIN star in 2025.",
    image: "/chefs/joe2.jpg",
  },
  colin: {
    name: "Colin McCormick",
    //  bio: "Brief bio about Chef Colin McCormick",
    image: "/chefs/colin.jpg",
  },
  rob: {
    name: "Rob Yates",
    // bio: "Robert Yates, a Carlsbad, CA native raised on SoCal surf, skate, and Mexican food, trained in classic French and Spanish technique. He rose to Sous Chef at Scoundrel under Joe Cash and now leads Dootsies as Chef de Cuisine. Off duty, he runs trails, fishes, and smokes BBQ.",
    image: "/chefs/rob.jpg",
  },
  tony: {
    name: "Tony Keely",
    // bio: "Brief bio about Tony",
    image: "/chefs/tony.jpg",
  },
  jess: {
    name: "Jess Gomez",
    // bio: "Brief bio about Jess Gomez",
    image: "/assets/jess.jpg",
  },
  gel: {
    name: "Angelika Wroolie",
    // bio: "Brief bio about Angelika Wroolie",
    image: "/assets/gel.jpg",
  },
  adam: {
    name: "Adam Reitz",
    // bio: "Brief bio about Adam Reitz",
    image: "/assets/adam.jpg",
  },
};

const CHEFS = [TEAM.colin, TEAM.rob, TEAM.tony];
const FRONT_OF_HOUSE = [TEAM.gel, TEAM.jess];

function Member({ member }) {
  return (
    <li className="about-team-member">
      <div className="about-team-photo">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 800px) 30vw, 300px"
        />
      </div>
      <h3>{member.name}</h3>
      {member.bio && <p>{member.bio}</p>}
    </li>
  );
}

export default function About() {
  return (
    <>
      <div className="about-feature-image">
        <Image
          src="/about/about-3.jpg"
          alt="Guests gathered in a dining room"
          fill
          sizes="100vw"
          style={{ objectPosition: "50% 75%" }}
          priority
        />
      </div>

      <Marquee />

      <section className="about-team" aria-labelledby="team-title">
        <div className="about-team-header">
          {/* <p className="mono">The people</p>
          <h2 id="team-title">Our Team</h2> */}
        </div>

        <ul className="about-team-lead">
          <Member member={TEAM.joe} />
        </ul>

        <div className="about-team-groups">
          <div className="about-team-group">
            <ul>
              {CHEFS.map((member) => (
                <Member member={member} key={member.name} />
              ))}
            </ul>
          </div>
          <div className="about-team-group">
            <ul>
              {FRONT_OF_HOUSE.map((member) => (
                <Member member={member} key={member.name} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
