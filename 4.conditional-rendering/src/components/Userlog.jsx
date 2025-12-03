const Userlog = (props) => {
  if (props.loggedIn && props.IsAdmin) {
    return <div>Welcome Admin</div>;
  } else {
    return <div>Welcome User</div>;
  }
};

export default Userlog;
