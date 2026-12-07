export const enquiryTypes = [
  { value: "book", label: "Book", help: "Questions from readers, book clubs, retailers or organisations." },
  { value: "media", label: "Media & Press", help: "Interviews, podcast invitations, articles and press requests." },
  { value: "speaking", label: "Speaking", help: "Conferences, panels, corporate events and community discussions." },
  { value: "collaboration", label: "Collaboration", help: "Partnerships and relevant business opportunities." },
  { value: "general", label: "General", help: "All other messages." },
] as const;

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 254;
