import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/slug";
export async function POST(req:NextRequest){
  const token=req.headers.get("authorization")?.replace(/^Bearer\s+/i,"");
  if(!process.env.INGEST_WEBHOOK_SECRET||token!==process.env.INGEST_WEBHOOK_SECRET)return NextResponse.json({error:"Unauthorized"},{status:401});
  const body=await req.json();const records=Array.isArray(body)?body:[body];
  if(!records.length||records.length>100)return NextResponse.json({error:"Submit between 1 and 100 records."},{status:400});
  const rows=[];
  for(const r of records){
    if(!r.title||!r.official_url)return NextResponse.json({error:"Each record requires title and official_url."},{status:400});
    try{new URL(r.official_url);if(r.source_url)new URL(r.source_url);}catch{return NextResponse.json({error:"Invalid URL."},{status:400});}
    rows.push({title:String(r.title).slice(0,240),slug:slugify(String(r.title))+"-"+Math.random().toString(36).slice(2,7),provider:r.provider||null,country:r.country||null,degree_levels:r.degree_levels||[],subjects:r.subjects||[],funding_type:r.funding_type||null,summary:r.summary||null,deadline:r.deadline||null,official_url:r.official_url,source_url:r.source_url||r.official_url,status:"pending",collection_method:r.collection_method||"api_import"});
  }
  const db=createAdminClient();const {data,error}=await db.from("opportunities").insert(rows).select("id,title,status");
  if(error)return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({inserted:data?.length||0,records:data},{status:201});
}
