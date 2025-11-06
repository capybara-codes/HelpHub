# Backend — How to run (Windows)

This project uses a Python venv at `backend/venv`. If you get "No module named 'bson'" or "No module named 'uvicorn'" it means the interpreter running the server doesn't have the required packages installed.

Preferred (no PowerShell execution policy changes):

1. From a terminal in the `backend` folder, run (uses the venv's python directly):

```powershell
# install dependencies into the venv (runs using the venv python directly)
.\venv\Scripts\python.exe -m pip install -r requirements.txt

# quick sanity check
.\venv\Scripts\python.exe -c "import pymongo, bson, uvicorn; print('pymongo', pymongo.__version__, 'uvicorn', uvicorn.__version__)"

# start the server using the venv python (ensures reload subprocess uses same interpreter)
.\venv\Scripts\python.exe -m uvicorn main:app --reload
```

If you prefer to activate the venv (PowerShell) and are blocked by script execution policy, either run the commands above (recommended) or temporarily allow scripts for the current process:

```powershell
# temporary for this PowerShell session only
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Troubleshooting:

- If `pip install` fails while building `pymongo` on Windows, make sure `pip`, `setuptools`, and `wheel` are up to date:

```powershell
.\venv\Scripts\python.exe -m pip install -U pip setuptools wheel
.\venv\Scripts\python.exe -m pip install pymongo
```

- If you still see build errors, paste the pip error output here and I can help interpret them. Often it means a binary wheel for your Python version doesn't exist and a build requires additional toolchains.

Notes:

- Using `python -m uvicorn` (or `.\venv\Scripts\python.exe -m uvicorn`) guarantees the server and its reload subprocess use the same interpreter and installed packages.
- `bson` is part of `pymongo`; installing `pymongo` provides `bson`.

If you want, I can try to finish the install and start the server from this environment — tell me "Finish install and start server" and I'll attempt it (may need to run build steps for pymongo).
