import React from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Department } from "../types";
import { PageContainer } from "../components/common/PageContainer";
import { BackLink } from "../components/common/BackLink";
import { getDepartmentIcon } from "../components/departments/DepartmentCard";
import {
  fetchBulletinsApi,
  fetchGalleryApi,
  fetchPresentationsApi,
  fetchProjectTeamApi,
} from "../api";
import {
  Activity,
  Download,
  FileText,
  Mail,
  Presentation as PresentationIcon,
  User,
  UserCheck,
  Users,
} from "lucide-react";

interface DepartmentDetailPageProps {
  departments: Department[];
}

export const DepartmentDetailPage: React.FC<DepartmentDetailPageProps> = ({
  departments,
}) => {
  const { id } = useParams<{ id: string }>();
  const department = departments.find((d) => d.id === id);

  const { data: team } = useQuery({
    queryKey: ["team", department?.id],
    queryFn: () => fetchProjectTeamApi(department!.id),
    enabled: !!department,
  });

  const { data: bulletins = [] } = useQuery({
    queryKey: ["bulletins", department?.id],
    queryFn: () => fetchBulletinsApi(department!.id),
    enabled: !!department,
  });

  const { data: presentations = [] } = useQuery({
    queryKey: ["presentations", department?.id],
    queryFn: () => fetchPresentationsApi(department!.id),
    enabled: !!department,
  });

  const { data: gallery = [] } = useQuery({
    queryKey: ["gallery", department?.id],
    queryFn: () => fetchGalleryApi(department!.id),
    enabled: !!department,
  });

  if (!department) {
    return (
      <PageContainer>
        <BackLink to="/departments" label="Back to All Departments" />
        <div className="bg-white border border-slate-200 rounded-lg p-12 text-center shadow-xs">
          <h1 className="text-2xl font-bold text-[#0b2344] font-display mb-2">
            Department Not Found
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            The requested department could not be found.
          </p>
          <Link
            to="/departments"
            className="inline-flex items-center px-4 py-2 rounded-md bg-[#0b2344] text-white text-sm font-medium hover:bg-[#071930] transition"
          >
            Browse all departments
          </Link>
        </div>
      </PageContainer>
    );
  }

  const Icon = getDepartmentIcon(department.id);

  return (
    <PageContainer>
      <BackLink to="/departments" label="Back to All Departments" />

      {/* Hero Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs mb-8">
        <div className="h-2 w-full bg-linear-to-r from-[#0b2344] to-[#0f766e]" />

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-lg bg-[#0b2344] text-white flex items-center justify-center shadow-xs shrink-0">
              <Icon size={22} />
            </div>
            {department.diseaseArea && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200">
                {department.diseaseArea}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-[#0b2344] font-display mb-3">
            {department.name}
          </h1>

          <p className="text-base text-slate-700 leading-relaxed max-w-3xl mb-8">
            {team?.projectTitle || department.focusArea}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
            <div className="flex items-start gap-3">
              <User className="text-[#0f766e] shrink-0 mt-0.5" size={20} />
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Lead Investigator
                </div>
                <div className="text-sm font-bold text-slate-800 mt-0.5">
                  {team?.pi.name || department.leadInvestigator || "Senior Faculty PI"}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Activity
                className="text-[#0f766e] shrink-0 mt-0.5"
                size={20}
              />
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Disease Focus
                </div>
                <div className="text-sm font-bold text-slate-800 mt-0.5">
                  {department.diseaseArea || "Translational Health"}
                </div>
              </div>
            </div>
          </div>

          {department.description && (
            <div className="mt-8 pt-6 border-t border-slate-200">
              <h2 className="text-lg font-bold text-[#0b2344] font-display mb-2">
                Research Focus &amp; Laboratory Mandate
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {department.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Research Team for this Department */}
      {team && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs mb-8 space-y-6">
          <h2 className="text-xl font-bold text-[#0b2344] font-display">
            Research Team
          </h2>

          <div
            className={`grid grid-cols-1 ${
              team.uohPis && team.uohPis.length > 0 ? "md:grid-cols-2" : ""
            } gap-3`}
          >
            <div className="bg-teal-50/50 border border-teal-100 rounded-lg p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0b2344] text-white flex items-center justify-center shrink-0">
                <UserCheck size={18} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm sm:text-base">
                    {team.pi.name}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-[#0f766e]">
                    {team.pi.role}
                  </span>
                </div>
                <div className="text-xs text-slate-500">{team.pi.affiliation}</div>
              </div>
            </div>

            {team.uohPis?.map((uohPi, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-[#0f766e] text-white flex items-center justify-center shrink-0">
                  <UserCheck size={18} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm sm:text-base">
                      {uohPi.name}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#0b2344]/10 text-[#0b2344] border border-[#0b2344]/20">
                      {uohPi.role === "Principal Investigator"
                        ? "Principal Investigator (UoH)"
                        : "PI (UoH)"}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    {uohPi.affiliation || "University of Hyderabad (Hub)"}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {team.coInvestigators.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <UserCheck size={14} className="text-[#0f766e]" />
                <span>Co-Investigators</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {team.coInvestigators.map((coPi, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-200 bg-slate-50/80 rounded-lg p-3 flex items-center justify-between gap-2"
                  >
                    <span className="font-semibold text-slate-800 text-sm">
                      {coPi.name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                        coPi.institution === "UoH"
                          ? "bg-[#0b2344]/10 text-[#0b2344] border border-[#0b2344]/20"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {coPi.institution === "UoH" ? "Co-PI (UoH)" : "Co-PI"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {team.members.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Users size={14} />
                <span>Project Members</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {team.members.map((member, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-100 bg-slate-50/60 rounded-lg p-3"
                  >
                    <div className="font-semibold text-slate-800 text-sm">
                      {member.name}
                    </div>
                    <div className="text-xs text-[#0f766e] font-medium mt-0.5">
                      {member.role}
                    </div>
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0b2344] mt-2 transition break-all"
                      >
                        <Mail size={12} className="shrink-0" />
                        <span>{member.email}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Department Bulletins & Presentations */}
      {(bulletins.length > 0 || presentations.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {bulletins.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#0b2344] font-display mb-4 flex items-center gap-2">
                <FileText size={18} className="text-[#0f766e]" />
                <span>Department Bulletins</span>
              </h2>
              <ul className="divide-y divide-slate-200">
                {bulletins.map((b) => (
                  <li key={b.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                      Vol. {b.volume} · Issue {b.issue}
                    </div>
                    <div className="font-semibold text-slate-900 text-sm mt-0.5">
                      {b.title}
                    </div>
                    {b.downloadUrl !== "#" && (
                      <a
                        href={b.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-[#0f766e] mt-1.5"
                      >
                        <Download size={12} /> Open PDF
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {presentations.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#0b2344] font-display mb-4 flex items-center gap-2">
                <PresentationIcon size={18} className="text-[#0f766e]" />
                <span>Department Presentations</span>
              </h2>
              <ul className="divide-y divide-slate-200">
                {presentations.map((p) => (
                  <li key={p.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="text-xs font-semibold text-slate-500 uppercase">
                      {p.date} · {p.venue}
                    </div>
                    <div className="font-semibold text-slate-900 text-sm mt-0.5">
                      {p.title}
                    </div>
                    {p.slidesUrl && (
                      <a
                        href={p.slidesUrl}
                        download={p.fileName ?? true}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f766e] hover:text-[#0b2344] mt-1.5"
                      >
                        <Download size={12} /> Download slides
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Department Gallery */}
      {gallery.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-[#0b2344] font-display mb-4">
            Department Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((g) => (
              <figure
                key={g.id}
                className="border border-slate-200 rounded-lg overflow-hidden"
              >
                <img
                  src={g.src}
                  alt={g.caption ?? department.name}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                {g.caption && (
                  <figcaption className="px-3 py-2 text-xs text-slate-600 bg-slate-50">
                    {g.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}
    </PageContainer>
  );
};
