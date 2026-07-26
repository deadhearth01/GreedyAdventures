const ICONS = ["icon-clock", "icon-customer", "icon-route", "icon-access-denied"];

const TourSnapShot = ({ tour }) => {
  return (
    <div className="row y-gap-30 justify-between pt-20">
      {tour?.snapshot?.map((item, i) => {
        const [label, value] = item.split(":");
        return (
          <div className="col-md-auto col-6" key={item}>
            <div className="d-flex">
              <i className={`${ICONS[i]} text-22 text-blue-1 mr-10`}></i>
              <div className="text-15 lh-15">
                {label}
                {value ? (
                  <>
                    :<br /> {value.trim()}
                  </>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TourSnapShot;
