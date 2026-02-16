const INTERPRETATIONS: Record<number, string> = {
  1: "You are a natural leader with strong independence and individuality. Your path is one of innovation, courage, and pioneering new directions. You have the drive to stand alone and forge your own way, inspiring others through your confidence and determination.",
  
  2: "You embody cooperation, diplomacy, and harmony. Your gift lies in bringing people together and creating balance in relationships. You are sensitive to others' needs and excel at mediation, partnership, and creating peaceful environments through your gentle strength.",
  
  3: "Creativity, self-expression, and joy define your essence. You have a natural talent for communication and artistic expression. Your optimistic spirit and ability to inspire others through words, art, or performance brings light and enthusiasm to those around you.",
  
  4: "You represent stability, practicality, and order. Your strength lies in building solid foundations and creating lasting structures. You are dependable, hardworking, and excel at turning dreams into reality through discipline, organization, and methodical effort.",
  
  5: "Freedom, adaptability, and change are your hallmarks. You thrive on variety and new experiences, with a natural curiosity about the world. Your versatile nature and ability to embrace change make you an excellent communicator and adventurer in life.",
  
  6: "You carry the energy of responsibility, balance, and nurturing. Your path involves caring for others and creating harmony in your environment. You have a strong sense of duty to family and community, and find fulfillment in service and creating beauty.",
  
  7: "Intuition, introspection, and spirituality guide your journey. You are a natural seeker of truth and wisdom, drawn to understanding life's deeper mysteries. Your analytical mind and spiritual awareness make you a philosopher and teacher of hidden knowledge.",
  
  8: "Ambition, power, and material success characterize your path. You have exceptional organizational abilities and the drive to achieve great things in the material world. Your strength lies in manifesting abundance and wielding authority with wisdom and integrity.",
  
  9: "Compassion, humanitarianism, and completion define your essence. You are here to serve the greater good and help humanity evolve. Your universal love and understanding make you a natural healer, teacher, and philanthropist with a global perspective.",
  
  11: "Master Number 11 carries the energy of spiritual illumination, intuition, and inspiration. You are a spiritual messenger with heightened sensitivity and psychic abilities. Your purpose is to inspire and enlighten others, serving as a channel for higher wisdom and consciousness.",
  
  22: "Master Number 22 embodies the Master Builder energy of manifestation and achievement. You have the rare ability to turn grand visions into concrete reality. Your practical idealism and exceptional organizational skills allow you to create lasting legacies that benefit humanity.",
  
  33: "Master Number 33 represents the Master Teacher of compassion, humanitarian service, and unconditional love. You carry the highest vibration of nurturing and healing. Your purpose is to uplift humanity through selfless service, teaching, and embodying divine love in action.",
};

export function getInterpretation(number: number): string {
  const interpretation = INTERPRETATIONS[number];
  
  if (interpretation) {
    return interpretation;
  }
  
  // Fallback for unexpected values
  return "This number carries unique energy that invites personal exploration and interpretation. Consider how this number resonates with your life experiences and inner wisdom.";
}
