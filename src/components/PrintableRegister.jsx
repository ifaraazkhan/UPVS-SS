import { isoToDisplay } from '../lib/format.js'

// Print-only view: renders ALL searched records in the dense, multi-column
// register format of the original Excel sheet (landscape). Hidden on screen,
// shown only when printing (see .print-area rules in index.css).
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

export default function PrintableRegister({ items, filterSummary }) {
  const printedOn = new Date().toLocaleDateString('en-GB') // DD/MM/YYYY

  return (
    <div className="print-area">
      <div className="print-header">
        <div className="print-title">विधान सभा सचिवालय, उत्तर प्रदेश</div>
        <div className="print-subtitle">याचिका समिति के समक्ष याचिकाओं की सूची</div>
        <div className="print-meta">
          <span>कुल रिकॉर्ड: {items.length}</span>
          {filterSummary ? <span>फ़िल्टर: {filterSummary}</span> : <span>फ़िल्टर: कोई नहीं (सभी)</span>}
          <span>मुद्रण तिथि: {printedOn}</span>
        </div>
      </div>

      <table className="print-register">
        <thead>
          <tr>
            <th>क्रमांक</th>
            <th>याचिका संख्या</th>
            <th>वर्ष</th>
            <th>फाइल सं.</th>
            <th className="pr-subject">याचिका का विवरण</th>
            <th>प्रस्तुतकर्ता सदस्य</th>
            <th>विधान सभा क्षेत्र</th>
            <th>जनपद</th>
            <th>संबंधित विभाग</th>
            <th>याचिका की स्थिति</th>
            <th>ग्राह्यता तिथि</th>
            <th>उपस्थापित तिथि</th>
            <th>प्रेषण तिथि</th>
            <th className="pr-aakhya">आख्या</th>
            {ROMAN.map((r) => <th key={r} className="pr-md">{r}</th>)}
            <th>स्थिति</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr><td colSpan={24} style={{ textAlign: 'center' }}>कोई रिकॉर्ड नहीं</td></tr>
          )}
          {items.map((p) => {
            const md = p.meetingDates || []
            return (
              <tr key={p.id}>
                <td>{p.serialNo}</td>
                <td>{p.petitionNo}</td>
                <td>{p.year}</td>
                <td>{p.fileNo}</td>
                <td className="pr-subject">{p.subject}</td>
                <td>{p.memberName}</td>
                <td>{p.constituency}</td>
                <td>{p.district}</td>
                <td>{p.department}{p.departmentCode ? ` (${p.departmentCode})` : ''}</td>
                <td>{p.status}</td>
                <td>{isoToDisplay(p.admissionDate)}</td>
                <td>{isoToDisplay(p.presentedDate)}</td>
                <td>{isoToDisplay(p.forwardedDate)}</td>
                <td className="pr-aakhya">{p.actionTakenReport}</td>
                {ROMAN.map((r, i) => (
                  <td key={r} className="pr-md">{isoToDisplay(md[i]?.date)}</td>
                ))}
                <td>{p.overallStatus}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="print-footer">
        विधान सभा सचिवालय, उत्तर प्रदेश — याचिका समिति (कम्प्यूटरीकृत सूची)
      </div>
    </div>
  )
}
