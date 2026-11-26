import React from "react";
import { Link } from "react-router-dom";
import { Department } from "../../types";
import {
  ArrowRight,
  Cpu,
  Dna,
  FlaskConical,
  Globe2,
  HeartPulse,
  Microscope,
  User,
} from "lucide-react";

const departmentIcons: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  biotech: Dna,
  "sports-science": HeartPulse,
  it: Cpu,
  chemistry: FlaskConical,
  "mol-bio": Microscope,
  zoology: Globe2,
};

export const getDepartmentIcon = (id: string) =>
  departmentIcons[id] ?? Dna;

interface DepartmentCardProps {
  department: Department;
}

export const DepartmentCard: React.FC<DepartmentCardProps> = ({
  department,
}) => {
  const Icon = getDepartmentIcon(department.id);

  return (
    <Link
      to={`/departments/${department.id}`}
      className="group bg-white border border-slate-200 hover:border-[#0f766e]/50 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
    >
      {/* Clean navy-to-teal accent bar */}
      <div className="h-1.5 w-full bg-linear-to-r from-[#0b2344] to-[#0f766e]" />

      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#0b2344] group-hover:bg-[#0f766e] text-white flex items-center justify-center shadow-xs transition-colors shrink-0">
              <Icon size={20} />
            </div>

            {department.diseaseArea && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200/80 text-right leading-tight">
                {department.diseaseArea}
              </span>
            )}
          </div>

          <h3 className="text-lg font-bold text-[#0b2344] mb-2.5 font-display leading-snug">
            {department.name}
          </h3>

          {department.leadInvestigator && (
            <div className="flex items-start gap-2 text-xs text-slate-700 mb-3">
              <User
                size={15}
                className="text-[#0f766e] shrink-0 mt-0.5"
              />
              <span className="font-semibold">{department.leadInvestigator}</span>
            </div>
          )}

          {department.description && (
            <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
              {department.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-[#0f766e] pt-1">
          <span>View department</span>
          <ArrowRight
            size={14}
            className="group-hover:translate-x-1 transition-transform"
          />
        </div>
      </div>
    </Link>
  );
};
