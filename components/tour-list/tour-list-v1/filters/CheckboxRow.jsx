"use client";

/** Template's sidebar checkbox row, wired to real state. */
const CheckboxRow = ({ label, count, checked, onChange }) => (
  <div className="row y-gap-10 items-center justify-between">
    <div className="col-auto">
      <div className="form-checkbox d-flex items-center">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <div className="form-checkbox__mark">
          <div className="form-checkbox__icon icon-check" />
        </div>
        <div className="text-15 ml-10">{label}</div>
      </div>
    </div>
    {count !== undefined && (
      <div className="col-auto">
        <div className="text-15 text-light-1">{count}</div>
      </div>
    )}
  </div>
);

export default CheckboxRow;
