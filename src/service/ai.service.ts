export const generateEmailReply = async (prompt: string) => {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama3.2',
      prompt: prompt,
      stream: false,
    }),
  })

  const data = await response.json()
  // console.log('RAW OLLAMA RESPONSE:', data)
  // console.log('RAW OLLAMA RESPONSE:', data.response)

  return data.response
}
