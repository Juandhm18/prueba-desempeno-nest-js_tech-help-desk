import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Ticket } from '../../tickets/entities/ticket.entity';

/**
 * Category Entity
 * Represents a type of support issue (e.g., Hardware, Software).
 */
@Entity('categories')
export class Category {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column()
    name: string;

    @Column({ nullable: true })
    description: string;

    // Relation: A Category can have many Tickets
    @OneToMany(() => Ticket, (ticket) => ticket.category)
    tickets: Ticket[];
}
