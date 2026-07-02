const headerContainer = document.querySelector(".get-repos");
const theInput = document.querySelector(".get-repos input");
const getBtn = document.querySelector(".get-repos .get-button");
const reposData = document.querySelector(".show-data");
const errorMessage = document.createElement("div");
errorMessage.className = "error-message";

reposData.innerHTML = `<span>No Data To Show</span>`;
getBtn.addEventListener("click", getRepos);

// Get Repos Function
async function getRepos() {
  if (theInput.value.trim() === "") {
    showError("Please Enter Github Username");
  } else {
    try {
      const response = await fetch(
        `https://api.github.com/users/${theInput.value.trim()}/repos`,
      );
      const repositories = await response.json();
      if (response.status === 200) {
        errorMessage.remove();
        reposData.innerHTML = "";

        if (repositories.length === 0) {
          reposData.innerHTML = `<span>User Don't Have Any Repositories For Show</span>`;
        }
        // Loop On Repos
        repositories.forEach((repo) => {
          showRepo(repo);
        });

      } else {
        reposData.innerHTML = "";
        showError("User Not Found");
      }
    } catch (error) {
      console.log(error);
    }
  }
}

function showRepo(repoObj) {
  const mainDiv = document.createElement("div");
  const repoName = document.createElement("div");
  const theUrl = document.createElement("a");
  const starSpan = document.createElement("span");

  mainDiv.className = "repo-box";

  repoName.append(repoObj.name);
  theUrl.append("Visit");
  theUrl.href = repoObj.html_url;
  theUrl.target = "_blank";
  starSpan.append("Stars ", repoObj.stargazers_count);

  mainDiv.append(repoName, starSpan, theUrl);

  reposData.appendChild(mainDiv);
}

function showError(message) {
  errorMessage.innerHTML = `<i class="fa-solid fa-circle-info"></i>`;
  errorMessage.append(message);
  headerContainer.appendChild(errorMessage);
  reposData.innerHTML = `<span>No Data To Show</span>`;
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getBtn.click();
  }
});
