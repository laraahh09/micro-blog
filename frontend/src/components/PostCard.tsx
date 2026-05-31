import { Link } from 'react-router-dom'
import { postsService } from '../services/posts.service'

interface PostCardProps {
  post: any
  onDeleted?: () => void
}

export default function PostCard({
  post,
  onDeleted,
}: PostCardProps) {
  const handleDelete = async () => {
  const confirmed = window.confirm(
    'Tem certeza que deseja excluir este post?'
  )

  if (!confirmed) return

  try {
    await postsService.delete(post.id)
      onDeleted?.()

    if (onDeleted) {
      onDeleted()
    }
  } catch (error) {
    console.error(error)
    alert('Erro ao excluir post')
  }
}

  return (
    <article className="glass rounded-3xl p-6 transition hover:-translate-y-1">
      <div className="flex gap-4">
        <div className="h-12 w-12 rounded-full bg-violet-600 flex items-center justify-center font-bold">
          {post.profile.name?.charAt(0)}
        </div>

        <div className="flex-1">
          <Link
            to={`/perfil/${post.profile.username}`}
            className="font-bold text-lg"
          >
            {post.profile.name}
          </Link>

          <p className="text-slate-400 text-sm">
            @{post.profile.username}
          </p>

          <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-200">
            {post.content}
          </p>

          <div className="mt-4 flex gap-2">
            <Link
              to={`/post/editar/${post.id}`}
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white"
            >
              Editar
            </Link>

            <button
              onClick={handleDelete}
              className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white"
            >
              Excluir
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}