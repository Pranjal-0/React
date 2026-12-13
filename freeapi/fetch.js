
async function main() {
  const response = await fetch("https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomusers?page=1&limit=10");
  if(!response) {console.error , console.log(response)}
  const payload = await response.json();
//   console.log(response.status, payload?.data?.data[0]); 
//   console.log(response.status, payload?.data?.data[0]?.location.timezone); 
    // console.log(response.status, payload?.data?.data[0]?.id); 
    // console.log(response.status, payload?.firstUser?.id, payload?.firstUser?.picture?.large);

    const firstUser = payload?.data?.data?.[1]
    console.log(firstUser)
    console.log(firstUser?.picture?.large)
    console.log(firstUser?.picture?.medium)



}

main().catch(console.error);