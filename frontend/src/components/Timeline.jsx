export default function Timeline({ contacts }) {
  const groupByDate = (date) => {
    const today = new Date();
    const d = new Date(date);

    if (d.toDateString() === today.toDateString()) return "Today";

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (d.toDateString() === yesterday.toDateString()) return "Yesterday";

    return "Earlier";
  };

  const groups = { Today: [], Yesterday: [], Earlier: [] };

  contacts.forEach((contact) => {
    const group = groupByDate(contact.createdAt);
    groups[group].push(contact);
  });

  return (
    <div className="mt-10 space-y-10">
      {Object.keys(groups).map(
        (group) =>
          groups[group].length > 0 && (
            <div key={group}>
              
              {/* Section Title */}
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                {group}
              </h3>

              {/* Timeline Items */}
              <div className="space-y-5">
                {groups[group].map((c) => (
                  <div
                    key={c._id}
                    className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-lg font-semibold text-gray-900">
                          {c.name}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {c.email} · {c.phone}
                        </p>
                      </div>

                      <span className="text-xs text-gray-400">
                        {new Date(c.createdAt).toLocaleTimeString()}
                      </span>
                    </div>

                    {c.message && (
                      <div className="mt-3 text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                        {c.message}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
      )}
    </div>
  );
}
