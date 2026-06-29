import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

const ModernTemplate = ({ data, accentColor }) => {
	const formatDate = (dateStr) => {
		if (!dateStr) return "";
		const [year, month] = dateStr.split("-");
		return new Date(year, month - 1).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short"
		});
	};

	const renderProfileImage = () => {
		if (!data.personal_info?.image) return null;

		return (
			<div className="absolute right-0 top-0 w-32 h-32 rounded-bl-3xl overflow-hidden">
				{typeof data.personal_info.image === 'string' ? (
					<img src={data.personal_info.image} alt="Profile" className="w-full h-full object-cover" />
				) : (
					<img src={URL.createObjectURL(data.personal_info.image)} alt="Profile" className="w-full h-full object-cover" />
				)}
			</div>
		);
	};

	return (
		<div className="max-w-4xl mx-auto bg-white text-gray-800">
			{/* Header */}
			<header className="p-8 text-white relative" style={{ backgroundColor: accentColor }}>
				{renderProfileImage()}
				<h1 className="text-4xl font-light mb-3">
					{data.personal_info?.full_name || "Your Name"}
				</h1>
				{data.personal_info?.profession && (
					<p className="text-lg font-light mb-3 opacity-90">
						{data.personal_info.profession}
					</p>
				)}

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm ">
					{data.personal_info?.email && (
						<div className="flex items-center gap-2">
							<Mail className="size-4" />
							<span>{data.personal_info.email}</span>
						</div>
					)}
					{data.personal_info?.phone && (
						<div className="flex items-center gap-2">
							<Phone className="size-4" />
							<span>{data.personal_info.phone}</span>
						</div>
					)}
					{data.personal_info?.location && (
						<div className="flex items-center gap-2">
							<MapPin className="size-4" />
							<span>{data.personal_info.location}</span>
						</div>
					)}
					{data.personal_info?.linkedin && (
						<a target="_blank" href={data.personal_info?.linkedin} className="flex items-center gap-2">
							<Linkedin className="size-4" />
							<span className="break-all text-xs">{data.personal_info.linkedin.split("https://www.")[1] ? data.personal_info.linkedin.split("https://www.")[1] : data.personal_info.linkedin}</span>
						</a>
					)}
					{data.personal_info?.website && (
						<a target="_blank" href={data.personal_info?.website} className="flex items-center gap-2">
							<Globe className="size-4" />
							<span className="break-all text-xs">{data.personal_info.website.split("https://")[1] ? data.personal_info.website.split("https://")[1] : data.personal_info.website}</span>
						</a>
					)}
				</div>
			</header>

			<div className="p-8">
				{/* Professional Summary */}
				{data.professional_summary && (
					<section className="mb-8">
						<h2 className="text-lg font-bold mb-4 pb-2" style={{ borderBottom: `2px solid ${accentColor}` }}>
							PROFESSIONAL SUMMARY
						</h2>
						<p className="text-gray-700 text-sm leading-relaxed">{data.professional_summary}</p>
					</section>
				)}

				{/* Experience */}
				{data.experience && data.experience.length > 0 && (
					<section className="mb-8">
						<h2 className="text-lg font-bold mb-6 pb-2" style={{ borderBottom: `2px solid ${accentColor}` }}>
							PROFESSIONAL EXPERIENCE
						</h2>

						<div className="space-y-6">
							{data.experience.map((exp, index) => (
								<div key={index} className="relative pl-4" style={{ borderLeft: `3px solid ${accentColor}` }}>

									<div className="flex justify-between items-start mb-2">
										<div>
											<h3 className="text-base font-bold text-gray-900">{exp.position}</h3>
											<p className="font-semibold text-gray-700">{exp.company}</p>
										</div>
										<div className="text-xs text-gray-600">
											{formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
										</div>
									</div>
									{exp.description && (
										<div className="text-gray-700 leading-relaxed mt-2 whitespace-pre-line text-xs">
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
					<section className="mb-8">
						<h2 className="text-lg font-bold mb-4 pb-2" style={{ borderBottom: `2px solid ${accentColor}` }}>
							PROJECTS
						</h2>

						<div className="space-y-6">
							{data.project.map((p, index) => (
								<div key={index} className="relative pl-4" style={{borderLeft: `3px solid ${accentColor}`}}>


									<div className="flex justify-between items-start">
										<div>
											<h3 className="text-base font-semibold text-gray-900">{p.name}</h3>
										</div>
									</div>
									{p.description && (
										<div className="text-gray-700 leading-relaxed text-sm mt-2">
											{p.description}
										</div>
									)}
								</div>
							))}
						</div>
					</section>
				)}

				<div className="grid sm:grid-cols-2 gap-8">
					{/* Education */}
					{data.education && data.education.length > 0 && (
						<section>
							<h2 className="text-lg font-bold mb-4 pb-2" style={{ borderBottom: `2px solid ${accentColor}` }}>
								EDUCATION
							</h2>

							<div className="space-y-4">
								{data.education.map((edu, index) => (
									<div key={index}>
										<h3 className="font-bold text-gray-900">
											{edu.degree} {edu.field && `in ${edu.field}`}
										</h3>
										<p style={{ color: accentColor }} className="font-semibold">{edu.institution}</p>
										<div className="flex justify-between items-center text-xs text-gray-600">
											<span>{formatDate(edu.graduation_date)}</span>
											{edu.gpa && <span>GPA: {edu.gpa}</span>}
										</div>
									</div>
								))}
							</div>
						</section>
					)}

					{/* Skills */}
					{data.skills && data.skills.length > 0 && (
						<section>
							<h2 className="text-lg font-bold mb-4 pb-2" style={{ borderBottom: `2px solid ${accentColor}` }}>
								CORE SKILLS
							</h2>

							<div className="flex flex-wrap gap-2">
								{data.skills.map((skill, index) => (
									<div key={index} className="px-3 py-1 text-xs rounded font-medium" style={{ backgroundColor: accentColor + '20', color: accentColor, border: `1px solid ${accentColor}40` }}>
										{skill}
									</div>
								))}
							</div>
						</section>
					)}
				</div>
			</div>
		</div>
	);
};

export default ModernTemplate;