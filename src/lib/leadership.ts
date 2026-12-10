export interface LeadershipProfile {
  id: string;
  fullName: string;
  roleTitle: string;
  bio: string;
  imageUrl?: string;
  isPlaceholder: boolean;
}

export const DEFAULT_LEADERSHIP_NOTICE =
  "[Placeholder: Official Board of Directors & Executive Leadership biographies will be published here upon formal release by Eliette Company Limited.]";

export const DEFAULT_LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: "exec-1",
    fullName: "",
    roleTitle: "Managing Director / Chief Executive Officer",
    bio: "Verified executive name, professional background, and portrait will be displayed upon formal publication approval.",
    imageUrl: "",
    isPlaceholder: true,
  },
  {
    id: "exec-2",
    fullName: "",
    roleTitle: "Director, International Trade & Operations",
    bio: "Verified executive name, professional background, and portrait will be displayed upon formal publication approval.",
    imageUrl: "",
    isPlaceholder: true,
  },
  {
    id: "exec-3",
    fullName: "",
    roleTitle: "Head, Technical & Advisory Services",
    bio: "Verified executive name, professional background, and portrait will be displayed upon formal publication approval.",
    imageUrl: "",
    isPlaceholder: true,
  },
];

export function parseLeadershipProfiles(raw?: string | null): LeadershipProfile[] {
  if (!raw) return DEFAULT_LEADERSHIP_PROFILES;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_LEADERSHIP_PROFILES;
    return parsed
      .filter((item) => item && typeof item === "object")
      .map((item, idx) => ({
        id:
          typeof item.id === "string" && item.id.trim()
            ? item.id.trim()
            : `exec-${idx + 1}`,
        fullName: typeof item.fullName === "string" ? item.fullName.trim() : "",
        roleTitle:
          typeof item.roleTitle === "string" ? item.roleTitle.trim() : "",
        bio: typeof item.bio === "string" ? item.bio.trim() : "",
        imageUrl: typeof item.imageUrl === "string" ? item.imageUrl.trim() : "",
        isPlaceholder: Boolean(item.isPlaceholder),
      }))
      .filter((item) => item.roleTitle.length > 0 || item.fullName.length > 0);
  } catch {
    return DEFAULT_LEADERSHIP_PROFILES;
  }
}
