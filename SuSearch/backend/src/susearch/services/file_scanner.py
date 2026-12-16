import os
from datetime import datetime
from pathlib import Path

class DocumentScanner:

    def __init__(self, database):
        self.database = database

    def get_modification_date(self, path):
        timestamp = os.path.getmtime(path)
        return datetime.fromtimestamp(timestamp).strftime("%Y-%m-%d %H:%M:%S")

    def scan_and_track(self, target_dir):
        target_path = Path(target_dir).resolve()
        if not target_path.exists():
            print(f"Error: Directory '{target_path}' does not exist.")
            return []

        tracked_files = self.database.get_file_data()

        documents_to_process = []

        skip_prefix = (".", "_")

        for root, dirs, files in os.walk(target_path):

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