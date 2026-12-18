   
   export default function Logout() {  
    return (
  <div>
        <form action="/api/logout" method="POST">
          <button>
            Se déconnecter
          </button>
        </form></div>);
  }