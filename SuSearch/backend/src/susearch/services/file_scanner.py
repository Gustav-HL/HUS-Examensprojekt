import os
from datetime import datetime
from pathlib import Path

class DocumentScanner:

    def __init__(self, database):
        self.database = database

    def get_modification_date(self, path):
        timestamp = os.path.getmtime(path)
        return datetime.fromtimestamp(timestamp).strftime("%Y-%m-%d %H:%M:%S")

    def scan_and_track(self, target_dir, excluded=None):
        target_path = Path(target_dir).resolve()
        excluded = set(excluded or [])

        if not target_path.exists():
            print(f"Error: Directory '{target_path}' does not exist.")
            return []

        tracked_files = self.database.get_file_data()

        documents_to_process = []

        skip_prefix = (".", "_")


        for root, dirs, files in os.walk(target_path):

            #Loopa igenom directories för att hämta dem till frontend för att select de foldrar som man vill skanna igenom 
            #{exluded} ska vara lista som returnas från frontend av vad som ska inte skannas 
            if Path(root) == target_path:
                dirs[:] = [d for d in dirs if d not in excluded]

            files[:] = [f for f in files if not f.startswith(skip_prefix)]

            for name in files:
                full_path = Path(root) / name
                if not full_path.exists():
                    continue

                current_mod_date = self.get_modification_date(full_path)
                stored_mod_date = tracked_files.get(str(full_path))

                if stored_mod_date != current_mod_date:
                    documents_to_process.append({
                        "name": name,
                        "full_path": full_path,
                        "modification_date": current_mod_date,
                    })

        return documents_to_process