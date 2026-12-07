import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const token = process.env.VERCEL_TOKEN;
    
    if (!token) {
      console.error('VERCEL_TOKEN is not configured in Environment Variables');
      return NextResponse.json({ error: 'VERCEL_TOKEN not configured' }, { status: 500 });
    }

    // فراخوانی API رسمی Vercel برای ساخت یک Deploy جدید
    const response = await fetch('https://api.vercel.com/v13/deployments', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'elen', // نام پروژه در Vercel
        gitSource: {
          type: 'github',
          org: 'sadegh6811-tech',
          repo: 'elen-t8888', // نام مخزن گیت‌هاب
          ref: 'main',        // شاخه‌ای که باید Deploy شود
        },
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('Vercel API Error:', data);
      throw new Error(data.error?.message || 'Deploy failed');
    }

    return NextResponse.json({ 
      success: true, 
      message: "Deployment triggered successfully!",
      deploymentId: data.id 
    });
    
  } catch (error: any) {
    console.error('Deploy Error:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
