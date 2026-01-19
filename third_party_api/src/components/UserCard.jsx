function UserCard({ user }) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-white/20 
                    rounded-2xl p-6 shadow-lg 
                    hover:shadow-2xl hover:-translate-y-1 
                    transition-all duration-300">

      {/* Avatar */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full 
                        bg-gradient-to-r from-indigo-500 to-purple-500 
                        flex items-center justify-center 
                        text-white font-bold text-lg">
          {user.name.charAt(0)}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {user.name}
          </h2>
          <p className="text-sm text-gray-500">
            {user.company.name}
          </p>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2 text-sm text-gray-600">
        <p>📧 {user.email}</p>
        <p>📍 {user.address.city}</p>
        <p>📞 {user.phone}</p>
      </div>
    </div>
  );
}

export default UserCard;
