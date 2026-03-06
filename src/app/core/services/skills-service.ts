import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Skill } from '../../types/skill';

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
    private http = inject(HttpClient);
    private skillsUrl = 'assets/store/skills.json';

    getSkills(): Observable<Skill[]> {
        return this.http.get<Skill[]>(this.skillsUrl);
    }
}
