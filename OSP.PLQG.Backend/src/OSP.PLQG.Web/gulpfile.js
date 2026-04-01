const gulp = require("gulp");
const { spawn } = require("child_process");
const path = require("path");

// Paths to theme directories
const themeDirs = [
  {
    name: "Primary",
    path: path.join(__dirname, "..", "OSP.PLQG.Theme.Primary"),
  },
];

// Task to start gulp watch in all theme directories
function watchAllThemes() {
  console.log("Starting SCSS watch in all theme directories...");

  const processes = [];

  themeDirs.forEach((theme) => {
    console.log(`Starting watch for ${theme.name} theme...`);

    const gulpProcess = spawn("gulp", ["watch"], {
      cwd: theme.path,
      stdio: "inherit",
      shell: true,
    });

    gulpProcess.on("error", (err) => {
      console.error(`Failed to start gulp watch for ${theme.name}:`, err);
    });

    gulpProcess.on("close", (code) => {
      console.log(
        `Gulp watch process for ${theme.name} exited with code ${code}`
      );
    });

    processes.push(gulpProcess);
  });

  return Promise.all(processes);
}

// Task to start gulp watch for specific theme
function watchTheme(themeName) {
  const theme = themeDirs.find(
    (t) => t.name.toLowerCase() === themeName.toLowerCase()
  );

  if (!theme) {
    console.error(
      `Theme '${themeName}' not found. Available themes: ${themeDirs
        .map((t) => t.name)
        .join(", ")}`
    );
    return Promise.reject(new Error(`Theme '${themeName}' not found`));
  }

  console.log(`Starting SCSS watch for ${theme.name} theme...`);

  const gulpProcess = spawn("gulp", ["watch"], {
    cwd: theme.path,
    stdio: "inherit",
    shell: true,
  });

  gulpProcess.on("error", (err) => {
    console.error(`Failed to start gulp watch for ${theme.name}:`, err);
  });

  gulpProcess.on("close", (code) => {
    console.log(
      `Gulp watch process for ${theme.name} exited with code ${code}`
    );
  });

  return gulpProcess;
}

// Task to install dependencies in all theme directories
function installAllThemeDeps(cb) {
  console.log("Checking dependencies for all themes...");

  let completed = 0;
  const total = themeDirs.length;

  themeDirs.forEach((theme) => {
    console.log(`Installing dependencies for ${theme.name} theme...`);

    const npmProcess = spawn("npm", ["install"], {
      cwd: theme.path,
      stdio: "inherit",
      shell: true,
    });

    npmProcess.on("close", (code) => {
      completed++;
      if (code === 0) {
        console.log(`${theme.name} theme dependencies installed successfully`);
      } else {
        console.error(`npm install failed for ${theme.name} with code ${code}`);
      }

      if (completed === total) {
        console.log("All theme dependencies installation completed");
        cb();
      }
    });
  });
}

// Task to install dependencies for specific theme
function installThemeDeps(themeName, cb) {
  const theme = themeDirs.find(
    (t) => t.name.toLowerCase() === themeName.toLowerCase()
  );

  if (!theme) {
    console.error(
      `Theme '${themeName}' not found. Available themes: ${themeDirs
        .map((t) => t.name)
        .join(", ")}`
    );
    cb(new Error(`Theme '${themeName}' not found`));
    return;
  }

  console.log(`Installing dependencies for ${theme.name} theme...`);

  const npmProcess = spawn("npm", ["install"], {
    cwd: theme.path,
    stdio: "inherit",
    shell: true,
  });

  npmProcess.on("close", (code) => {
    if (code === 0) {
      console.log(`${theme.name} theme dependencies installed successfully`);
    } else {
      console.error(`npm install failed for ${theme.name} with code ${code}`);
    }
    cb();
  });
}

// Default task - watch all themes
const defaultTask = gulp.series(installAllThemeDeps, watchAllThemes);

// Export tasks
exports.watch = watchAllThemes;
exports.watchAll = watchAllThemes;
exports.watchPrimary = () => watchTheme("Primary");
exports.watchSite = () => watchTheme("Site");
exports.install = installAllThemeDeps;
exports.installPrimary = (cb) => installThemeDeps("Primary", cb);
exports.installSite = (cb) => installThemeDeps("Site", cb);
exports.default = defaultTask;
