
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import PostCard from '../components/PostCard'
import { postsService } from '../services/posts.service'

export default function Home() {
 const [posts,setPosts]=useState([])

 useEffect(()=>{
   postsService.getFeed(1,20).then((r:any)=>setPosts(r.posts))
 },[])

 return (
  <div className="min-h-screen">
   <Header />

   <main className="mx-auto max-w-7xl px-6 py-10">
    <section className="glass rounded-[32px] p-10 mb-8">
      <span className="rounded-full border border-violet-500 px-4 py-1 text-sm">
        Rede Social Moderna
      </span>

      <h1 className="mt-6 text-6xl font-black">
        Compartilhe ideias.
      </h1>

      <p className="mt-4 text-slate-300 max-w-2xl">
        Um microblog com visual premium, inspirado em plataformas modernas.
      </p>
    </section>

    <div className="space-y-5">
      {posts.map((post:any)=><PostCard key={post.id} post={post} />)}
    </div>
   </main>
  </div>
 )
}
