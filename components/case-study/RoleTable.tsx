import type { RoleAssignment } from "@/lib/types";
import RoleIndicator from "@/components/ui/RoleIndicator";

const HEAD_CLASS = "py-3 pr-4 font-sans text-xs font-medium uppercase tracking-wide text-ink-muted";

/**
 * Activity / Role / Why table. Renders as a real table on md+ and as
 * stacked cards below md, purely via CSS (hidden md:table + md:hidden).
 */
export default function RoleTable({ roles }: { roles: RoleAssignment[] }) {
  return (
    <div>
      <table className="hidden w-full border-collapse text-left text-sm md:table">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className={HEAD_CLASS}>
              Activity
            </th>
            <th scope="col" className={HEAD_CLASS}>
              Role
            </th>
            <th scope="col" className={`${HEAD_CLASS} pr-0`}>
              Why
            </th>
          </tr>
        </thead>
        <tbody>
          {roles.map((assignment) => (
            <tr key={assignment.activity} className="border-b border-line align-top">
              <td className="py-4 pr-4 text-ink">{assignment.activity}</td>
              <td className="py-4 pr-4">
                <RoleIndicator role={assignment.role} />
              </td>
              <td className="py-4 text-ink-muted">{assignment.rationale}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="grid gap-4 md:hidden">
        {roles.map((assignment) => (
          <li key={assignment.activity} className="rounded-lg border border-line p-4">
            <p className="font-medium text-ink">{assignment.activity}</p>
            <div className="mt-2">
              <RoleIndicator role={assignment.role} />
            </div>
            <p className="mt-2 text-sm text-ink-muted">{assignment.rationale}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
