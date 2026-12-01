export interface SnapshotMetric {
  label: string;
  value: string;
  detail: string;
  countUp?: {
    from: number;
    to: number;
    decimals?: number;
    suffix?: string;
  };
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlight?: string;
}

export interface SkillDomain {
  id: "microbiological" | "clinical" | "quality";
  title: string;
  subtitle: string;
  code: string;
  skills: string[];
}

export interface InternshipHighlight {
  step: string;
  title: string;
  detail: string;
}

export const RESUME_DATA = {
  name: "S. DEEBIGA",
  displayName: "S. Deebiga",
  roleTitle: "M.Sc. Microbiology Graduate",
  focusArea: "Clinical Microbiology & Diagnostic Laboratory Practice",
  contact: {
    phoneDisplay: "+91 9345230938",
    phoneHref: "tel:+919345230938",
    email: "deebiga2004@gmail.com",
    emailHref: "mailto:deebiga2004@gmail.com",
    linkedinDisplay: "linkedin.com/in/s-deebiga",
    linkedinHref: "https://www.linkedin.com/in/s-deebiga",
  },
  objective:
    "M.Sc. Microbiology graduate seeking a clinical microbiology role in a hospital setting, applying skills in aseptic microbial isolation, pathogen identification, antimicrobial susceptibility testing, ELISA-based diagnostics, sterilization validation, and water and environmental microbial monitoring to support accurate infectious disease diagnosis and infection control.",
  snapshotMetrics: [
    {
      label: "Postgraduate Standing",
      value: "8.43 CGPA",
      detail: "M.Sc. Microbiology · 2024 – 2026",
      countUp: { from: 0, to: 8.43, decimals: 2, suffix: " CGPA" },
    },
    {
      label: "Clinical Rotation",
      value: "30 Days",
      detail: "Vinayaka Mission's Medical College & Hospital",
      countUp: { from: 0, to: 30, decimals: 0, suffix: " Days" },
    },
    {
      label: "Published Chapter",
      value: "2024",
      detail: "ISBN: 978-81-972451-4-5",
      countUp: { from: 1995, to: 2024, decimals: 0 },
    },
    {
      label: "Quality Standards",
      value: "GLP & GMP",
      detail: "Aseptic & Sterilization Validation",
    },
  ] satisfies SnapshotMetric[],
  internship: {
    role: "Microbiology Intern",
    institution: "Vinayaka Mission's Medical College & Hospital, Karaikal",
    duration: "30 Days",
    bullets: [
      "Performed patient blood collection (phlebotomy) under clinical laboratory procedures.",
      "Gained hands-on exposure to pathogen isolation from blood samples.",
      "Practiced DNA/RNA extraction and observed clinical laboratory instrumentation.",
      "Developed familiarity with basic PCR workflow.",
    ],
    workflow: [
      {
        step: "01",
        title: "Phlebotomy & Specimen Collection",
        detail:
          "Performed patient blood collection under clinical laboratory procedures with strict aseptic handling.",
      },
      {
        step: "02",
        title: "Blood Sample Pathogen Isolation",
        detail:
          "Gained hands-on exposure to isolating pathogens from clinical blood samples.",
      },
      {
        step: "03",
        title: "Nucleic Acid Extraction",
        detail:
          "Practiced DNA/RNA extraction and observed clinical laboratory instrumentation.",
      },
      {
        step: "04",
        title: "Molecular Diagnostic Workflow",
        detail:
          "Developed familiarity with basic PCR workflow in a hospital diagnostic setting.",
      },
    ] satisfies InternshipHighlight[],
  },
  skillDomains: [
    {
      id: "microbiological",
      title: "Microbiological Techniques",
      subtitle: "Culture maintenance, isolation & classical microscopy",
      code: "LAB-01",
      skills: [
        "Aseptic techniques",
        "Media preparation",
        "Isolation, purification, and maintenance of bacterial, fungal, and cyanobacterial cultures",
        "Serial dilution",
        "Streak, spread, and pour plate methods",
        "Motility testing",
        "Gram, spore, and capsule staining",
      ],
    },
    {
      id: "clinical",
      title: "Clinical & Diagnostic Techniques",
      subtitle: "Infectious disease testing & molecular workflows",
      code: "DX-02",
      skills: [
        "Pathogen identification",
        "Antimicrobial susceptibility testing (AST)",
        "ELISA-based diagnostics",
        "DNA/RNA extraction",
        "Basic PCR workflow",
        "Phlebotomy and blood-sample handling",
      ],
    },
    {
      id: "quality",
      title: "Water Quality & Laboratory Standards",
      subtitle: "Environmental monitoring, validation & compliance",
      code: "QA-03",
      skills: [
        "Environmental and water microbial monitoring",
        "Wastewater treatment and recycling principles",
        "Sterilization validation",
        "Good Laboratory Practices (GLP)",
        "Good Manufacturing Practices (GMP)",
      ],
    },
  ] satisfies SkillDomain[],
  education: [
    {
      degree: "M.Sc. Microbiology",
      institution: "Bharathidasan University",
      period: "2024 – 2026",
      scoreLabel: "CGPA",
      scoreValue: "8.43",
      highlight: "Postgraduate Specialization",
    },
    {
      degree: "B.Sc. Microbiology",
      institution: "AVC College",
      period: "2021 – 2024",
      scoreLabel: "CGPA",
      scoreValue: "7.81",
      highlight: "Undergraduate Degree",
    },
    {
      degree: "Class XII, State Board",
      institution: "State Board",
      period: "2021",
      scoreLabel: "Percentage",
      scoreValue: "82.5% (495/600)",
      highlight: "Higher Secondary",
    },
  ] satisfies EducationItem[],
  publication: {
    authors: "Dharanika R. R., Deebiga S., et al.",
    year: "2024",
    title:
      "A Review on Microbial Biodegradation of Organophosphate and Organochlorine of Pesticide (Chapter 9)",
    book: "In V. K. Sangode et al. (Eds.), Applied Trends in Life Science, Vol. II",
    isbn: "978-81-972451-4-5",
    fullCitation:
      "Dharanika R. R., Deebiga S., et al. (2024). A Review on Microbial Biodegradation of Organophosphate and Organochlorine of Pesticide (Chapter 9). In V. K. Sangode et al. (Eds.), Applied Trends in Life Science, Vol. II. ISBN: 978-81-972451-4-5.",
  },
  strengths: [
    {
      title: "Aseptic Precision & Sterility",
      description:
        "Strong attention to aseptic practice, sterilization, and laboratory accuracy.",
    },
    {
      title: "Clinical Workflow Readiness",
      description:
        "Familiarity with clinical sample processing and diagnostic laboratory workflows.",
    },
    {
      title: "Regulatory Compliance Mindset",
      description:
        "Good Laboratory Practices (GLP) and Good Manufacturing Practices (GMP) awareness.",
    },
  ],
} as const;
