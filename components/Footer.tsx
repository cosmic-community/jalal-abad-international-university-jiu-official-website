import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* University Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">JIU</span>
              </div>
              <span className="font-bold text-lg">JIU</span>
            </div>
            <p className="text-gray-300 text-sm">
              Jalal-abad International University - Your gateway to world-class education in medicine, engineering, business, and social sciences.
            </p>
            <div className="text-gray-300 text-sm">
              <p>Jalal-Abad, Kyrgyzstan</p>
              <p>Phone: +996 (3722) 5-XX-XX</p>
              <p>Email: info@jiu.edu.kg</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/programs" className="hover:text-white">Programs</Link></li>
              <li><Link href="/admissions" className="hover:text-white">Admissions</Link></li>
              <li><Link href="/faculty" className="hover:text-white">Faculty</Link></li>
              <li><Link href="/campus" className="hover:text-white">Campus Life</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            </ul>
          </div>

          {/* Academic */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Academic</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/programs/mbbs" className="hover:text-white">MBBS Program</Link></li>
              <li><Link href="/programs/engineering" className="hover:text-white">Engineering</Link></li>
              <li><Link href="/programs/business" className="hover:text-white">Business</Link></li>
              <li><Link href="/programs/social-sciences" className="hover:text-white">Social Sciences</Link></li>
              <li><Link href="/research" className="hover:text-white">Research</Link></li>
            </ul>
          </div>

          {/* Student Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Student Resources</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/student-portal" className="hover:text-white">Student Portal</Link></li>
              <li><Link href="/library" className="hover:text-white">Library</Link></li>
              <li><Link href="/international-students" className="hover:text-white">International Students</Link></li>
              <li><Link href="/scholarships" className="hover:text-white">Scholarships</Link></li>
              <li><Link href="/support" className="hover:text-white">Student Support</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Jalal-abad International University (JIU). All rights reserved.</p>
          <p className="mt-2">Committed to excellence in education and global accessibility.</p>
        </div>
      </div>
    </footer>
  )
}