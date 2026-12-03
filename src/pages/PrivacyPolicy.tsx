import { SITE } from '../data'

const sections = [
  {
    title: '1. Scope',
    body: [
      'This policy explains how EVA DYNAMO LTD handles information when you visit evadynamo.com or use the VPS Drive Uploader utility associated with our Google Drive integration.',
      'The uploader is a private utility operated by us for file transfers to a Google Drive account authorized by the account holder. It is not a public file-hosting or multi-user service.',
    ],
  },
  {
    title: '2. Information accessed through Google',
    body: [
      'When the Google Drive integration is authorized, the utility receives OAuth authorization credentials and accesses Google Drive only as needed to carry out file uploads requested by the operator. File names, file metadata, and file contents may be processed during those transfers.',
      'The utility does not need to read or analyze the contents of files for advertising, profiling, or unrelated purposes.',
    ],
  },
  {
    title: '3. How information is used',
    body: [
      'Information is used to authenticate the authorized Google account, transfer the selected files to the configured Google Drive folder, report transfer status, and diagnose operational errors.',
      'The utility is configured to upload completed downloads to Google Drive. Temporary local copies may be removed after a successful upload unless the operator chooses to retain them.',
    ],
  },
  {
    title: '4. Storage and security',
    body: [
      'The utility runs on a server controlled by or made available to EVA DYNAMO LTD. OAuth credentials, transfer logs, and temporary files may be stored on that server as required to operate the integration.',
      'We use reasonable safeguards to restrict access to the server and its configuration. No method of electronic storage or transmission is completely secure.',
    ],
  },
  {
    title: '5. Sharing and disclosure',
    body: [
      'We do not sell personal information or Google user data. Data is sent to Google when required to authenticate the account and store files in the Google Drive destination selected by the operator. Infrastructure providers may process data as necessary to host the server.',
      'We may disclose information if required by law or where necessary to protect the security of the service and its users.',
    ],
  },
  {
    title: '6. Retention and deletion',
    body: [
      'Files uploaded to Google Drive remain there until deleted by the account holder. Temporary server-side files and operational logs are retained only as needed for transfer operations, troubleshooting, and security. The operator can remove local files and logs from the server.',
      'Google Drive access can be revoked at any time through the Google Account security settings. Revoking access prevents future transfers until authorization is granted again.',
    ],
  },
  {
    title: '7. Google API Services User Data Policy',
    body: [
      'The use and transfer of information received from Google APIs will comply with the Google API Services User Data Policy, including its Limited Use requirements. Google user data is used only to provide the user-facing functionality described in this policy and is not sold or used for advertising.',
    ],
  },
  {
    title: '8. Your choices',
    body: [
      'You can choose whether to authorize Google Drive access, revoke that authorization through your Google Account, and delete uploaded files directly from Google Drive. You may contact us with questions or requests concerning information handled by us.',
    ],
  },
  {
    title: '9. Children',
    body: [
      'This utility is not directed to children, and we do not knowingly collect personal information from children through it.',
    ],
  },
  {
    title: '10. Changes to this policy',
    body: [
      'We may update this policy when the website, utility, or applicable requirements change. The effective date below indicates the latest revision.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#F7F6F2] px-[24px] py-[64px] md:px-[48px] md:py-[88px]">
      <div className="mx-auto w-full max-w-[900px]">
        <p className="font-body text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FF4D00]">Legal · Privacy</p>
        <h1 className="mt-[14px] font-display text-[42px] font-bold leading-[1.08] tracking-[-0.04em] text-[#17150F] md:text-[60px]">Privacy Policy</h1>
        <p className="mt-[18px] max-w-[700px] font-body text-[16px] leading-[175%] text-[#4A463D]">
          This policy describes how {SITE.legalName} handles information in connection with this website and our private Google Drive upload utility.
        </p>
        <div className="mt-[24px] border-y border-[rgba(23,21,15,0.12)] py-[16px] font-body text-[13px] text-[#8A857B]">
          Effective date: December 3, 2026 · Operator: {SITE.legalName}
        </div>
        <div className="mt-[36px] space-y-[30px]">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-[21px] font-semibold text-[#17150F]">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-[10px] font-body text-[15px] leading-[185%] text-[#4A463D]">{paragraph}</p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="font-display text-[21px] font-semibold text-[#17150F]">11. Contact</h2>
            <p className="mt-[10px] font-body text-[15px] leading-[185%] text-[#4A463D]">
              For privacy questions or requests, contact {SITE.legalName} at{' '}
              <a className="text-[#FF4D00] underline underline-offset-4" href={'mailto:' + SITE.email}>{SITE.email}</a>.
            </p>
            <p className="mt-[8px] font-body text-[15px] leading-[185%] text-[#4A463D]">
              Website: <a className="text-[#FF4D00] underline underline-offset-4" href="https://evadynamo.com/">https://evadynamo.com/</a>
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}
