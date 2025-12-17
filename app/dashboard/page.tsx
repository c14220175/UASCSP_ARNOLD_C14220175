import { createClient } from '@/utils/supabase/server'
import { logout } from '@/app/auth/actions'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect('/login')
  }

  const { data: announcements, error: dbError } = await supabase
    .from('announcements')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header & Logout */}
        <div className="flex justify-between items-center bg-white p-6 rounded-lg shadow mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard Karyawan</h1>
            <p className="text-gray-600">Selamat datang, <span className="font-semibold">{user.email}</span></p>
          </div>
          
          <form action={logout}>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition">
              Logout
            </button>
          </form>
        </div>

        {/* Content Section */}
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Pengumuman Terbaru</h3>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {announcements?.map((note) => (
            <div key={note.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h4 className="font-bold text-lg mb-2 text-blue-800">{note.title}</h4>
              <p className="text-gray-600 text-sm">{note.content}</p>
              <div className="mt-4 text-xs text-gray-400">
                {new Date(note.created_at).toLocaleDateString('id-ID')}
              </div>
            </div>
          ))}
          
          {(!announcements || announcements.length === 0) && (
            <p className="text-gray-500 italic">Tidak ada pengumuman saat ini.</p>
          )}
        </div>
      </div>
    </div>
  )
}
