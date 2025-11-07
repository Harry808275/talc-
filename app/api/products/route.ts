import { NextResponse } from 'next/server'

export async function GET() {
  // This would typically fetch from a database
  const products = [
    {
      id: 1,
      name: 'Talc',
      description: 'Premium quality talc with high whiteness and brightness',
      features: [
        'High Whiteness & Brightness',
        'High Purity',
        'Free from Asbestos and Heavy Metals'
      ],
      applications: [
        'Cosmetic',
        'Paint',
        'Ceramic',
        'Paper',
        'Pharmaceutical',
        'Food',
        'Plastic'
      ]
    }
  ]

  return NextResponse.json(products)
}

