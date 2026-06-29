import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

const ClassicTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-8 bg-white text-gray-800 leading-relaxed">
            {/* Header */}
            <header className="mb-8 pb-6" style={{ borderBottom: `3px solid ${accentColor}` }}>
                <div className="flex items-start gap-6 mb-4">
                    {/* Profile Image */}
                    {data.personal_info?.image && (
                        <div className="flex-shrink-0">
                            {typeof data.personal_info.image === 'string' ? (
                                <img src={data.personal_info.image} alt="Profile" className="w-28 h-28 object-cover rounded-lg" style={{ border: `3px solid ${accentColor}` }} />
                            ) : (
                                <img src={URL.createObjectURL(data.personal_info.image)} alt="Profile" className="w-28 h-28 object-cover rounded-lg" style={{ border: `3px solid ${accentColor}` }} />
                            )}
                        </div>
                    )}
                    
                    {/* Name and Title */}
                    <div className="flex-1">
                        <h1 className="text-4xl font-bold mb-1" style={{ color: accentColor }}>
                    {data.personal_info?.full_name || "Your Name"}
                </h1>
                        {data.personal_info?.profession && (
                            <p className="text-lg font-semibold mb-4" style={{ color: accentColor + '80' }}>
                                {data.personal_info.profession}
                            </p>
                        )}

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    {data.personal_info?.email && (
                        <div className="flex items-center gap-1">
                            <Mail className="size-4" />
                            <span>{data.personal_info.email}</span>
                        </div>
                    )}
                    {data.personal_info?.phone && (
                        <div className="flex items-center gap-1">
                            <Phone className="size-4" />
                            <span>{data.personal_info.phone}</span>
                        </div>
                    )}
                    {data.personal_info?.location && (
                        <div className="flex items-center gap-1">
                            <MapPin className="size-4" />
                            <span>{data.personal_info.location}</span>
                        </div>
                    )}
                    {data.personal_info?.linkedin && (
                        <div className="flex items-center gap-1">
                            <Linkedin className="size-4" />
                            <span className="break-all">{data.personal_info.linkedin}</span>
                        </div>
                    )}
                    {data.personal_info?.website && (
                        <div className="flex items-center gap-1">
                            <Globe className="size-4" />
                            <span className="break-all">{data.personal_info.website}</span>
                        </div>
                    )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Professional Summary */}
            {data.professional_summary && (
                <section className="mb-6">
                    <h2 className="text-lg font-bold mb-3 py-2" style={{ color: 'white', backgroundColor: accentColor, paddingLeft: '12px' }}>
                        PROFESSIONAL SUMMARY
                    </h2>
                    <p className="text-gray-700 leading-relaxed">{data.professional_summary}</p>
                </section>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-lg font-bold mb-4 py-2" style={{ color: 'white', backgroundColor: accentColor, paddingLeft: '12px' }}>
                        PROFESSIONAL EXPERIENCE
                    </h2>

                    <div className="space-y-4">
                        {data.experience.map((exp, index) => (
                            <div key={index} className="pl-4" style={{ borderLeft: `4px solid ${accentColor}` }}>
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-base">{exp.position}</h3>
                                        <p className="text-gray-700 font-semibold">{exp.company}</p>
                                    </div>
                                    <div className="text-right text-sm text-gray-600">
                                        <p>{formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}</p>
                                    </div>
                                </div>
                                {exp.description && (
                                    <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                                        {exp.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {data.project && data.project.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-lg font-bold mb-4 py-2" style={{ color: 'white', backgroundColor: accentColor, paddingLeft: '12px' }}>
                        PROJECTS
                    </h2>

                    <ul className="space-y-3 ">
                        {data.project.map((proj, index) => (
                            <div key={index} className="flex justify-between items-start pl-4" style={{ borderLeft: `4px solid ${accentColor}` }}>
                                <div>
                                    <li className="font-semibold text-gray-800 ">{proj.name}</li>
                                    <p className="text-gray-600 text-sm">{proj.description}</p>
                                </div>
                            </div>
                        ))}
                    </ul>
                </section>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-lg font-bold mb-4 py-2" style={{ color: 'white', backgroundColor: accentColor, paddingLeft: '12px' }}>
                        EDUCATION
                    </h2>

                    <div className="space-y-3">
                        {data.education.map((edu, index) => (
                            <div key={index} className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        {edu.degree} {edu.field && `in ${edu.field}`}
                                    </h3>
                                    <p className="text-gray-700">{edu.institution}</p>
                                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                                </div>
                                <div className="text-sm text-gray-600">
                                    <p>{formatDate(edu.graduation_date)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-lg font-bold mb-4 py-2" style={{ color: 'white', backgroundColor: accentColor, paddingLeft: '12px' }}>
                        CORE SKILLS
                    </h2>

                    <div className="flex gap-3 flex-wrap">
                        {data.skills.map((skill, index) => (
                            <div key={index} className="px-3 py-1 text-gray-700 rounded" style={{ backgroundColor: accentColor + '15', border: `1px solid ${accentColor}40` }}>
                                {skill}
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

export default ClassicTemplate;