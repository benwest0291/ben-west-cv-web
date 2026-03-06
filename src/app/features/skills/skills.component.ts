import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeadingComponent } from "../../components/heading/heading.component";
import { SkillsService } from '../../core/services/skills-service';
import { Skill } from '../../types/skill';

@Component({
    selector: 'app-skills',
    imports: [CommonModule, HeadingComponent],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.scss'
  })
export class SkillsComponent implements OnInit {
	private skillsService = inject(SkillsService);
    protected heading = 'Tech Skills';
    protected skills: Skill[] = [];
    protected isPaused = false;

    ngOnInit(): void {
        this.getSkills();
    }

	getSkills(): void {
		this.skillsService.getSkills().subscribe({
			next: (data: Skill[]) => {
				this.skills = data;
			},
			error: (err) => {
				console.warn('Failed to load skills JSON:', err);
			},
		});
	}
}
