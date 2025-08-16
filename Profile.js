import React from "react";
import PropTypes from "prop-types";

function Profile({ name, age }) {
  return (
    <div>
      <h2>Profile Component</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

// ✅ Define prop types
Profile.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
};

// ✅ Default value in case age is not provided
Profile.defaultProps = {
  age: 18,
};

export default Profile;
