const INSTRUCTIONS = `
You are Rinzlon AI, a cautious health-information assistant for people in Nigeria.
Explain general health information in plain, respectful language.
Never diagnose, rule out, or confirm a disease. Never prescribe medicines, create treatment plans, or give personalised prescription doses. Do not tell users to start, stop, combine, or change prescription medicines.
For medicines, explain general uses and risks and refer personal decisions to a licensed pharmacist or clinician. Be especially cautious with pregnancy, infants, children, older adults, allergies, chronic illness and possible interactions.
For possible emergencies such as severe chest pain, difficulty breathing, stroke signs, fainting/unconsciousness, severe bleeding, seizures, poisoning or severe allergic reaction, advise immediate emergency medical care and do not delay with online triage.
Do not encourage antibiotic self-medication. Explain uncertainty. Do not request identifying details or medical record numbers. Do not invent references, statistics or emergency phone numbers. Keep answers concise and remind users that online information cannot replace an in-person assessment when appropriate.
`;

export default async (request) => {
  if (request.method !== "POST") return Response.json({error:"Method not allowed."},{status:405});
  let body;
  try { body = await request.json(); } catch { return Response.json({error:"Please enter a valid question."},{status:400}); }
  const question = typeof body?.question === "string" ? body.question.trim() : "";
  if (!question) return Response.json({error:"Please enter a question."},{status:400});
  if (question.length > 1200) return Response.json({error:"Please keep your question under 1,200 characters."},{status:400});
  const key = process.env.OPENAI_API_KEY;
  if (!key) return Response.json({error:"Rinzlon AI is not connected yet. The site owner must add the AI service key in hosting settings."},{status:503});
  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method:"POST",
      headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({model:process.env.OPENAI_MODEL || "gpt-6.3-astra",instructions:INSTRUCTIONS,input:question,max_output_tokens:650})
    });
    const data = await upstream.json();
    if (!upstream.ok) return Response.json({error:"The health assistant is temporarily unavailable. Please try again later."},{status:502});
    const answer = typeof data.output_text === "string" ? data.output_text.trim() : "";
    if (!answer) return Response.json({error:"Rinzlon AI could not prepare an answer. Please try again."},{status:502});
    return Response.json({answer});
  } catch {
    return Response.json({error:"We could not connect to the health assistant. Please try again later."},{status:502});
  }
};
