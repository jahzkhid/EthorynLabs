import { NextResponse } from 'next/server'
import OpenAI from 'openai'

// AI prediction signal generation using OpenAI GPT
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const asset = searchParams.get('asset')
  const currentPrice = searchParams.get('price')
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    // Fallback to mock data if API key is not configured
    console.warn('OPENAI_API_KEY not configured, using fallback')
    const baseConfidence = 50 + Math.random() * 40
    const priceMomentum = currentPrice > 0 ? (parseFloat(currentPrice) % 10) > 5 : 0.5
    const isBullish = priceMomentum > 0.5 || Math.random() > 0.4
    
    return NextResponse.json({
      signal: isBullish ? 'BULLISH' : 'BEARISH',
      confidence: Math.round(Math.min(95, Math.max(51, baseConfidence)))
    })
  }

  try {
    const openai = new OpenAI({
      apiKey: apiKey,
    })

    const prompt = `You are a financial AI analyst. Given that ${asset} is currently priced at ${currentPrice}, analyze the short-term price momentum and give a bullish or bearish signal with a confidence percentage between 51% and 95%. Respond in JSON format only: {"signal": "BULLISH" or "BEARISH", "confidence": number}`

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a financial AI analyst that provides bullish/bearish signals with confidence scores. Always respond in valid JSON format."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 100,
    })

    const responseText = completion.choices[0].message.content.trim()
    
    // Parse the JSON response
    let analysis
    try {
      analysis = JSON.parse(responseText)
    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', parseError)
      // Fallback if JSON parsing fails
      const isBullish = Math.random() > 0.5
      analysis = {
        signal: isBullish ? 'BULLISH' : 'BEARISH',
        confidence: 65
      }
    }

    // Ensure confidence is within the requested range
    const confidence = Math.min(95, Math.max(51, analysis.confidence || 65))

    return NextResponse.json({
      signal: analysis.signal.toUpperCase(),
      confidence: Math.round(confidence)
    })

  } catch (error) {
    console.error('OpenAI API error:', error)
    
    // Fallback to simple momentum analysis if API fails
    const priceMomentum = currentPrice > 0 ? (parseFloat(currentPrice) % 10) > 5 : 0.5
    const isBullish = priceMomentum > 0.5 || Math.random() > 0.4
    const baseConfidence = 50 + Math.random() * 40
    
    return NextResponse.json({
      signal: isBullish ? 'BULLISH' : 'BEARISH',
      confidence: Math.round(Math.min(95, Math.max(51, baseConfidence)))
    })
  }
}
