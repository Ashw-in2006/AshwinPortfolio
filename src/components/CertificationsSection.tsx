import { motion } from "framer-motion";
import { Award, ExternalLink, FileText, CheckCircle, Clock } from "lucide-react";

interface Cert {
  title: string;
  issuer: string;
  skills: string[];
  certUrl?: string;
  status?: "completed" | "in-progress" | "enrolled";
}

const certs: Cert[] = [
  {
    title: "Tata GenAI Data Analytics Simulation",
    issuer: "Tata Group | Forage",
    skills: ["Generative AI", "Data Analytics", "Business Intelligence"],
    certUrl: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_691934eef6e23f7a00c06751_1766335516982_completion_certificate.pdf",
  },
  {
    title: "Cybersecurity Analyst Simulation",
    issuer: "Forage",
    skills: ["Network Security", "Threat Analysis", "Incident Response"],
    certUrl: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_691934eef6e23f7a00c06751_1763916014304_completion_certificate.pdf",
  },
  {
    title: "Unstop Certificate",
    issuer: "Unstop",
    skills: ["Competitive Programming", "Problem Solving"],
    certUrl: "https://unstop.com/certificate-preview/50a1c054-a2e7-4897-ab82-9e8442f20ca7",
  },
  {
    title: "Unstop Leadership Certificate",
    issuer: "Unstop",
    skills: ["Team Leadership", "Event Management", "Public Speaking"],
    certUrl: "https://unstop.com/certificate-preview/2f9133db-b26d-4afa-b439-f58f5bb9e287",
  },
  {
    title: "Unstop Event Certificate",
    issuer: "Unstop",
    skills: ["Hackathon Participation", "Project Presentation"],
    certUrl: "https://unstop.com/certificate-preview/55f6f27f-a8ff-45e0-98a7-64d65ce41442",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    skills: ["Cloud Computing", "AWS Services", "Cloud Architecture"],
    certUrl: "https://skillbuilder.aws/training-activity",
  },
  {
    title: "NPTEL Cloud Computing (Elite)",
    issuer: "IIT Kharagpur | NPTEL",
    skills: ["Distributed Systems", "Virtualization", "Cloud Security"],
    certUrl: "https://u3447072.ct.sendgrid.net/ls/click?upn=u001.KVe6xeK12Gy7P9NKD6c-2FfA8kUcTfdj2zZbRwWxeemwo7qmqfXC2neivSOXORPm-2BkUJHF_LPmeYAeGTeLjWf-2BB6gF4TXynwRN6ScJkvuqTWRtkfW44RpoT25i5HC4lcNiOGosuYKA85lLpejq7eei2XJcRYxEj-2BOzLansZp7SKSCxbFBq1BvYNwuPHAQcX6EGaIN-2B7q5ywWWnlbBr1GqQ5O4-2Fq2VpWjlxTBWTQbjOrS6uDOIyqn1AF8FdkeIBPDeamk4-2BfQvhdWj-2BeksAn7GmFRBrt7zHv5CedshhzQb-2Bx3SHGsE4-3D",
  },
  {
    title: "HP Data Science & Analytics",
    issuer: "HP",
    skills: ["Data Analysis", "Statistical Modeling", "Python"],
    certUrl: "https://mail.google.com/mail/u/0?ui=2&ik=ab96856193&attid=0.1&permmsgid=msg-f:1835426555165271503&th=1978beba37f1e5cf&view=att&zw&disp=inline"
  },

  {
    title: "HP AI for Beginners ",
    issuer: "HP",
    skills: ["Data Analysis", "Statistical Modeling", "Python"],
    certUrl: "https://mail.google.com/mail/u/0?ui=2&ik=ab96856193&attid=0.1&permmsgid=msg-f:1823985220875243532&th=195018e4fdd4d00c&view=att&zw&disp=inline"
  },

  {
    title: "Infosys Springboard – Java",
    issuer: "Infosys",
    skills: ["Core Java", "OOP", "Spring Framework"],
    certUrl: "https://infyspringboard.onwingspan.com/web/en/app/toc/lex_auth_012880464547618816347_shared/overview"
  },
  
  {
    title: "Infosys Springboard – Python",
    issuer: "Infosys",
    skills: ["Core Python", "OOP", "Python"],
    certUrl: "https://infyspringboard.onwingspan.com/web/en/app/toc/lex_auth_013204562301591552112_shared/overview"
  },

  {
    title: "Infosys Springboard – Introduction to Business Intelligence",
    issuer: "Infosys",
    skills: ["Core Analysis", "Marketting", "Business"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_10881547671768720000_shared/f3e968d2-6dc5-4c7a-b44f-40e77b74a206.pdf"
  },

  {
    title: "Infosys Springboard – Multidimensional Data Modeling",
    issuer: "Infosys",
    skills: ["OLTP", "OLAP", "MDDM"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_30771123829859942000_shared/63baf245-e896-4389-abe4-477fa35b3cb2.pdf"
  },

  {
    title: "Infosys Springboard – Introduction to Entity Relationship ER Modeling",
    issuer: "Infosys",
    skills: ["ER - Analysis", "Flowgorithm", "ER-Model"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_14761064290942548000_shared/c0214e1e-c4ed-4763-b574-be4a3cc84d07.pdf"
  },

  {
    title: "Infosys Springboard – Agile Scrum in Practice",
    issuer: "Infosys",
    skills: [" Scrum process", "InfyAgile process", "Scrum basics"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_5501638797018560000_shared/93b39071-c8ae-4441-8722-313d33c5fc25.pdf"
  },
  {
    title: "Infosys Springboard – Software Engineering and Agile software development",
    issuer: "Infosys",
    skills: ["Scrum", "Agile", "SDLC"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_013382690411003904735_shared/6c7af635-0b43-4ed9-bb95-3000c67d75fe.pdf"
  },
  {
    title: "Infosys Springboard – Excel",
    issuer: "Infosys",
    skills: [ "dashboard", "advanced functions"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_0141658536638955523/4c7ab18e-e3be-400b-bfd5-2f7a79cc604c.pdf"
  },
  {
    title: "Infosys Springboard – Data Science",
    issuer: "Infosys",
    skills: [ "visualization", "deep learning", "model evaluation"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_0141687577445335044/05924275-4ef9-417e-9295-d94af6c182d5.pdf"
  },
  {
    title: "Infosys Springboard – Cloud Technologies",
    issuer: "Infosys",
    skills: [ "Google Cloud", "containers", "VM setup on AWS"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_01416934482619596839/3f681dfc-76c8-4ce2-8cc0-65618908a326.pdf"
  },
  {
    title: "Infosys Springboard – Big Data",
    issuer: "Infosys",
    skills: [ "Apache Kafka", " Frameworks", "Storm"],
    certUrl: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_01415596506118553696/010d30f7-b1b5-4809-803e-716c33ca8f9a.pdf"
  },
  
  


];

const CertificationsSection = () => (
  <section id="certifications" className="py-20">
    <div className="container mx-auto px-4">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <h2 className="font-display text-3xl font-bold mb-2">
          <span className="text-gradient-cyan">Certifications</span> & Achievements
        </h2>
        <p className="text-muted-foreground mb-10 text-sm">Verified credentials and professional development</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-4 flex flex-col hover:border-primary/30 transition-colors group"
            >
              <div className="flex items-start gap-3 mb-3">
                <Award className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{c.title}</p>
                  <p className="text-xs text-muted-foreground">{c.issuer}</p>
                </div>
                {c.status && (
                  <span className={`flex items-center gap-1 text-[10px] font-mono shrink-0 ${c.status === "in-progress" ? "text-yellow-400" : "text-neon-blue"}`}>
                    <Clock className="w-3 h-3" />
                    {c.status === "in-progress" ? "In Progress" : "Enrolled"}
                  </span>
                )}
                {!c.status && (
                  <CheckCircle className="w-3.5 h-3.5 text-neon-green shrink-0" />
                )}
              </div>

              <div className="flex flex-wrap gap-1 mb-3 flex-1">
                {c.skills.map((s) => (
                  <span key={s} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">
                    {s}
                  </span>
                ))}
              </div>

              {c.certUrl && (
                <div className="flex gap-2">
                  <a href={c.certUrl} target="_blank" rel="noopener noreferrer"
                    className="btn-neon rounded-md px-2.5 py-1.5 text-xs flex items-center gap-1">
                    <FileText className="w-3 h-3" /> View
                  </a>
                  <a href={c.certUrl} target="_blank" rel="noopener noreferrer"
                    className="btn-neon-accent rounded-md px-2.5 py-1.5 text-xs flex items-center gap-1">
                    <ExternalLink className="w-3 h-3" /> Verify
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default CertificationsSection;
