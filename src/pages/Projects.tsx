import { useState } from "react";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Dialog, DialogContent } from "@/components/ui/dialog";

// Main project images
import foodImage from "@/assets/project-food.jpg";
import educationImage from "@/assets/project-education.jpg";
import shelterImage from "@/assets/project-shelter.jpg";

// Gallery images
import gallery1 from "@/assets/gallery1.jpg";
import gallery2 from "@/assets/gallery2.jpg";
import gallery3 from "@/assets/gallery3.jpg";
import gallery4 from "@/assets/gallery4.jpg";
import gallery5 from "@/assets/gallery5.jpg";
import gallery6 from "@/assets/gallery6.jpg";

// RAF images
import raf2 from "@/assets/RAF2.jpg";
import raf3 from "@/assets/RAF3.jpg";
import raf4 from "@/assets/RAF4.jpg";
import raf5 from "@/assets/RAF5.jpg";
import raf6 from "@/assets/RAF6.jpg";
import raf7 from "@/assets/RAF7.jpg";
import raf8 from "@/assets/RAF8.jpg";

// Educational Donation images
// IMPORTANT: These files are .JPG, not .jpg
import ed1 from "@/assets/ED11.jpeg";
import ed2 from "@/assets/ED2.JPG";
import ed3 from "@/assets/ED3.JPG";
import ed4 from "@/assets/ED4.JPG";
import ed5 from "@/assets/ED5.JPG";
import ed6 from "@/assets/ED6.JPG";
import ed7 from "@/assets/ED7.JPG";
import ed8 from "@/assets/ED8.JPG";

// Muslim Community images
import mu1 from "@/assets/MUS1.jpeg";
import mu2 from "@/assets/MUS2.jpeg";
import mu3 from "@/assets/MUS3.jpeg";
import mu4 from "@/assets/MUS4.jpeg";
import mu5 from "@/assets/MUS5.jpeg";
import mu6 from "@/assets/MUS6.jpeg";
import mu7 from "@/assets/MUS7.jpeg";
import mu8 from "@/assets/MUS8.jpeg";
//import mu1 from "@/assets/MU1.jpg";
//import mu2 from "@/assets/MU2.jpg";
//import mu3 from "@/assets/MU3.jpg";
//import mu4 from "@/assets/MU4.jpg";
//import mu5 from "@/assets/MU5.jpg";
//import mu6 from "@/assets/MU6.jpg";
//import mu7 from "@/assets/MU7.jpg";
//import mu8 from "@/assets/MU8.jpg";

// Collaboration images
import cl1 from "@/assets/CL1.jpg";
import cl2 from "@/assets/CL2.jpg";
import cl3 from "@/assets/CL3.jpg";
import cl4 from "@/assets/CL4.jpg";
import cl5 from "@/assets/CL5.jpg";
import cl6 from "@/assets/CL6.jpg";
import cl7 from "@/assets/CL7.jpg";
import cl8 from "@/assets/CL8.jpg";
import cl9 from "@/assets/CL9.jpg";
import cl10 from "@/assets/CL10.jpg";
import cl11 from "@/assets/CL11.jpg";
import cl12 from "@/assets/CL12.jpg";

// Health Administration images
import ha1 from "@/assets/HA1.jpeg";
import ha2 from "@/assets/HA2.jpeg";
import ha3 from "@/assets/HA3.jpeg";
import ha4 from "@/assets/HA4.jpeg";
import ha5 from "@/assets/HA5.jpeg";
import ha6 from "@/assets/HA6.jpeg";
import ha7 from "@/assets/HA7.jpeg";
import ha8 from "@/assets/HA8.jpeg";

// Prisons Donation images
import pr1 from "@/assets/PR1.jpeg";
import pr2 from "@/assets/PR2.jpeg";
import pr3 from "@/assets/PR3.jpeg";
import pr4 from "@/assets/PR4.jpeg";
import pr5 from "@/assets/PR5.jpeg";
import pr6 from "@/assets/PR6.jpeg";
import pr7 from "@/assets/PR7.jpeg";
import pr8 from "@/assets/PR8.jpeg";

interface Project {
  title: string;
  note: string;
  image: string;
  gallery: string[];
  description: string;
  impact: string;
  status: string;
}

const Projects = () => {
  const [open, setOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const projects: Project[] = [
    {
      title: "Where There Is Need, There Should Be Care",
      note: "Our visit to Rhafiki Satellite Village was more than a donation; it was an expression of compassion and a reminder that meaningful change begins when we choose to stand with communities that need support.",
      image: foodImage,
      gallery: [raf2, raf3, raf4, raf5, raf6, raf7, raf8],
      description:
        "Providing nutritious meals and food packages to ensure no child goes hungry. We distribute over 1,000 meals monthly to orphanages and vulnerable children in our community.",
      impact: "10,000+ meals donated",
      status: "Ongoing",
    },

    {
      title: "Equipping Young Minds, Empowering the Future",
      note: "Asana’s Foundation provided essential educational materials to primary and JHS students, supporting their learning journey and reinforcing our belief that every child deserves the opportunity and resources to learn, grow, and dream.",
      image: educationImage,
      gallery: [ed1, ed2, ed3, ed4, ed5, ed6, ed7, ed8],
      description:
        "Supplying school materials, uniforms, and educational resources to help children succeed in their studies. We believe education is the key to breaking the cycle of poverty.",
      impact: "500+ children supported",
      status: "Ongoing",
    },

    {
      title: "A Ramadan of Giving, A Community of Care",
      note: "Ramadan is more than a month of fasting; it is a season of generosity, compassion, and standing together. Asana’s Foundation had the privilege of sharing these values with GMSA students in Winneba through a meaningful Ramadan outreach.",
      image: shelterImage,
      gallery: [mu1, mu2, mu3, mu4, mu5, mu6, mu7, mu8],
      description:
        "Creating and maintaining safe, loving shelter homes where children can grow up with dignity and care.",
      impact: "3 shelter homes operated",
      status: "Expanding",
    },

    {
      title: "Beyond the Walls, Humanity Remains",
      note: "At Asana’s Foundation, we believe that dignity and compassion should reach everyone, regardless of circumstance. Our outreach to Winneba Prisons was an expression of that belief—an opportunity to extend care, support, and hope to those within the walls.",
      image: foodImage,
      gallery: [pr1, pr2, pr3, pr4, pr5, pr6, pr7, pr8],
      description:
        "Ensuring children have access to basic healthcare services, including check-ups, vaccinations, and emergency care.",
      impact: "200+ children covered",
      status: "Ongoing",
    },

    {
      title: "United by Purpose. Together for KATH",
      note: "Asana’s Foundation, in collaboration with The Freeman Foundation, came together to support Komfo Anokye Teaching Hospital (KATH) with essential medical and sanitary supplies, including blood pressure apparatus and other vital items.",
      image: educationImage,
      gallery: [
        cl1,
        cl2,
        cl3,
        cl4,
        cl5,
        cl6,
        cl7,
        cl8,
        cl9,
        cl10,
        cl11,
        cl12,
      ],
      description:
        "Providing vocational training and life skills programs for older children to prepare them for independent living.",
      impact: "100+ youth trained",
      status: "New",
    },

    {
      title: "Students United, Communities Empowered",
      note: "Asana’s Foundation, in collaboration with the Health Administration and Education Students’ Association (HAESA), came together at Pearl House, Winneba, to extend care, support, and meaningful service to the community. The initiative reflects our shared belief that when young people unite around a purpose, they can create lasting impact.",
      image: shelterImage,
      gallery: [ha1, ha2, ha3, ha4, ha5, ha6, ha7, ha8],
      description:
        "Organizing community events, awareness campaigns, and volunteer programs to build strong support networks.",
      impact: "150+ volunteers engaged",
      status: "Ongoing",
    },
  ];

  const handleImageClick = (image: string) => {
    setActiveImage(image);
    setOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="font-heading font-bold text-5xl md:text-6xl text-foreground mb-6">
              Our Projects
            </h1>

            <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the initiatives transforming lives and building brighter
              futures for children.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 space-y-20">
          {projects.map((project, index) => (
            <div key={index} className="text-center">
              <h2 className="font-heading font-bold text-3xl mb-6 text-foreground">
                {project.title}
              </h2>
              <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto">{project.note}</p>
              
              {/* Image Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"> {project.gallery.map((img, imageIndex) => ( <div key={`${project.title}-${imageIndex}`} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted" > <img src={img} onClick={() => handleImageClick(img)} alt={`${project.title} image ${imageIndex + 1}`} className="absolute inset-0 w-full h-full object-cover object-center cursor-pointer hover:scale-105 hover:opacity-90 transition-all duration-300" loading={imageIndex < 2 ? "eager" : "lazy"} decoding="async" fetchPriority={imageIndex === 0 ? "high" : "auto"} /> </div> ))} </div>
            </div>
          ))}
        </div>
      </section>

      {/* Image Preview Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-0 max-w-4xl w-full max-h-[90vh] overflow-auto bg-background rounded-lg">
          {activeImage && (
            <img
              src={activeImage}
              alt="Project preview"
              className="w-full h-auto max-h-[85vh] object-contain"
            />
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Projects;